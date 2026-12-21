import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { homedir, tmpdir } from "node:os";
import { delimiter, dirname, join, resolve } from "node:path";
import { describe, test } from "node:test";
import { fileURLToPath } from "node:url";
import { runHygieneCheck } from "./check-hygiene.mts";
import {
  buildMinimalNbbEdn,
  isEphemeralProofBase,
  KOTOBA_SHA,
  ProofStandaloneError,
  runProofStandalone,
} from "./proof-standalone.mts";
import { resolveSetupEnvironment, runSetup, SetupError } from "./setup.mts";
import { runVerifyReleaseApkSuite } from "./test-verify-release-apk.mts";
import {
  extractSignerDigest,
  formatReport,
  normalizeCertificatePin,
  SUPPORTED_ABIS,
  validateBadgingOutput,
  verifyReleaseApk,
  VerifyReleaseApkError,
} from "./verify-release-apk.mts";

const SCRIPTS_DIR = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(SCRIPTS_DIR, "..");
const PERSISTENT_TEST_BASE = isEphemeralProofBase(REPO_ROOT) ? homedir() : REPO_ROOT;

function writeExecutableNodeScript(filePath: string, body: string): void {
  writeFileSync(filePath, `#!/usr/bin/env node\n${body}\n`, { encoding: "utf8", mode: 0o755 });
  chmodSync(filePath, 0o755);
}

describe("verify-release-apk.mts and test-verify-release-apk.mts", () => {
  test("end-to-end fixture suite passes all positive and negative controls", () => {
    const lines: string[] = [];
    const result = runVerifyReleaseApkSuite((line) => lines.push(line));
    assert.ok(result.passed.length >= 13);
    assert.equal(lines.length, result.passed.length);
    assert.ok(lines.includes("PASS valid ABI, non-debuggable, matching certificate"));
    assert.ok(lines.includes("PASS debug APK"));
    assert.ok(lines.includes("PASS multiple signers"));
  });

  test("normalizeCertificatePin validates length and hex characters and lowercases", () => {
    const upper = "ABCDEF0123456789".repeat(4);
    assert.equal(normalizeCertificatePin(upper), upper.toLowerCase());
    assert.throws(() => normalizeCertificatePin(undefined), VerifyReleaseApkError);
    assert.throws(() => normalizeCertificatePin(""), VerifyReleaseApkError);
    assert.throws(() => normalizeCertificatePin("g".repeat(64)), VerifyReleaseApkError);
    assert.throws(() => normalizeCertificatePin("a".repeat(63)), VerifyReleaseApkError);
  });

  test("validateBadgingOutput rejects duplicate native-code lines and accepts all supported ABIs", () => {
    for (const abi of SUPPORTED_ABIS) {
      assert.doesNotThrow(() => validateBadgingOutput(`native-code: '${abi}'\n`, abi));
    }
    assert.throws(
      () => validateBadgingOutput("native-code: 'arm64-v8a'\nnative-code: 'arm64-v8a'\n", "arm64-v8a"),
      /exactly arm64-v8a/,
    );
    assert.throws(() => validateBadgingOutput("package: name='x'\n", "arm64-v8a"), /exactly arm64-v8a/);
  });

  test("extractSignerDigest requires exactly one #1 signer with valid 64-hex digest", () => {
    const pin = "0123456789abcdef".repeat(4);
    assert.equal(
      extractSignerDigest(`Signer #1 certificate SHA-256 digest: ${pin.toUpperCase()}\n`),
      pin,
    );
    assert.throws(
      () => extractSignerDigest(`Signer #2 certificate SHA-256 digest: ${pin}\n`),
      /exactly one signer/,
    );
    assert.throws(
      () => extractSignerDigest("Signer #1 certificate SHA-256 digest: not-hex\n"),
      /exactly one signer/,
    );
  });

  test("verifyReleaseApk resolves leading-dash APK filenames to absolute paths and rejects directories", () => {
    const work = mkdtempSync(join(tmpdir(), "verify-apk-unit."));
    try {
      const dashApk = join(work, "-leading-dash.apk");
      writeFileSync(dashApk, "synthetic-apk-data", "utf8");
      const pin = "a".repeat(64);
      const seenPaths: string[] = [];

      const report = verifyReleaseApk({
        args: ["x86_64", "-leading-dash.apk"],
        cwd: work,
        env: { AWAI_RELEASE_CERT_SHA256: pin },
        runCommand: (cmd, args) => {
          seenPaths.push(args[2]);
          if (cmd === "aapt2") {
            return { status: 0, stdout: "native-code: 'x86_64'\n", stderr: "" };
          }
          return {
            status: 0,
            stdout: `Signer #1 certificate SHA-256 digest: ${pin}\n`,
            stderr: "",
          };
        },
      });

      assert.equal(report.apk, resolve(work, "-leading-dash.apk"));
      assert.deepEqual(seenPaths, [report.apk, report.apk]);
      assert.match(formatReport(report), /^([0-9a-f]{64})  /m);

      assert.throws(
        () =>
          verifyReleaseApk({
            args: ["x86_64", work],
            cwd: work,
            env: { AWAI_RELEASE_CERT_SHA256: pin },
          }),
        /APK file not found/,
      );
    } finally {
      rmSync(work, { recursive: true, force: true });
    }
  });
});

describe("setup.mts", () => {
  test("rejects when git is missing from PATH", () => {
    const emptyBin = mkdtempSync(join(tmpdir(), "setup-no-git."));
    try {
      assert.throws(
        () => resolveSetupEnvironment({ env: { PATH: emptyBin }, homeDir: emptyBin }),
        (err: unknown) => err instanceof SetupError && /git not found on PATH/.test(err.message),
      );
    } finally {
      rmSync(emptyBin, { recursive: true, force: true });
    }
  });

  test("rejects when kbb is missing from PATH and KBB_HOME", () => {
    const work = mkdtempSync(join(tmpdir(), "setup-no-kbb."));
    try {
      const binDir = join(work, "bin");
      mkdirSync(binDir, { recursive: true });
      writeExecutableNodeScript(join(binDir, "git"), "process.exit(0);");

      assert.throws(
        () =>
          resolveSetupEnvironment({
            env: { PATH: binDir, KBB_HOME: join(work, "missing-kotoba") },
            homeDir: work,
            homebrewJavaHome: join(work, "no-java"),
          }),
        (err: unknown) => err instanceof SetupError && /kbb not found on PATH/.test(err.message),
      );
    } finally {
      rmSync(work, { recursive: true, force: true });
    }
  });

  test("resolves KBB_HOME, KBB_ENGINE, Homebrew JAVA_HOME fallback, and runs setup commands", () => {
    const work = mkdtempSync(join(tmpdir(), "setup-ok."));
    try {
      const binDir = join(work, "bin");
      const kotobaHome = join(work, "kotoba");
      const engineDir = join(work, "org-babashka-nbb");
      const fakeJavaHome = join(work, "openjdk");

      mkdirSync(binDir, { recursive: true });
      mkdirSync(join(kotobaHome, "bin"), { recursive: true });
      mkdirSync(engineDir, { recursive: true });
      mkdirSync(join(fakeJavaHome, "bin"), { recursive: true });

      writeExecutableNodeScript(join(binDir, "git"), "process.exit(0);");
      writeExecutableNodeScript(join(kotobaHome, "bin", "kbb"), "process.exit(0);");
      writeExecutableNodeScript(join(fakeJavaHome, "bin", "java"), "process.exit(0);");
      writeFileSync(join(engineDir, "cli.js"), "// stub engine\n", "utf8");

      const calls: Array<{ cmd: string; args: readonly string[]; cwd: string }> = [];
      const logs: string[] = [];

      const env = runSetup({
        env: { PATH: binDir, KBB_HOME: kotobaHome },
        homeDir: work,
        repoRoot: work,
        homebrewJavaHome: fakeJavaHome,
        log: (line) => logs.push(line),
        runCommand: (cmd, args, opts) => {
          calls.push({ cmd, args, cwd: opts.cwd });
          return { status: 0 };
        },
      });

      assert.equal(env.JAVA_HOME, fakeJavaHome);
      assert.equal(env.KBB_HOME, kotobaHome);
      assert.equal(env.KBB_ENGINE, join(engineDir, "cli.js"));
      assert.equal(env.KBB_NO_STDLIB, "1");
      assert.deepEqual(calls, [
        { cmd: "kbb", args: ["-Spath", "-M:dev:test"], cwd: work },
        { cmd: "kbb", args: ["-M:dev:run"], cwd: work },
      ]);
      assert.ok(logs.some((line) => line.includes("setup: done.")));
    } finally {
      rmSync(work, { recursive: true, force: true });
    }
  });

  test("stops with SetupError on non-zero kbb exit and exits non-zero from CLI when git missing", () => {
    const work = mkdtempSync(join(tmpdir(), "setup-fail."));
    try {
      const binDir = join(work, "bin");
      mkdirSync(binDir, { recursive: true });
      writeExecutableNodeScript(join(binDir, "git"), "process.exit(0);");
      writeExecutableNodeScript(join(binDir, "kbb"), "process.exit(0);");

      assert.throws(
        () =>
          runSetup({
            env: { PATH: binDir },
            homeDir: work,
            repoRoot: work,
            homebrewJavaHome: join(work, "no-java"),
            log: () => {},
            runCommand: () => ({ status: 17 }),
          }),
        /kbb -Spath -M:dev:test failed \(exit 17\)/,
      );

      const cliRes = spawnSync(process.execPath, [join(SCRIPTS_DIR, "setup.mts")], {
        encoding: "utf8",
        env: { PATH: join(work, "empty") },
        shell: false,
      });
      assert.equal(cliRes.status, 1);
      assert.match(cliRes.stderr, /setup: git not found on PATH/);
    } finally {
      rmSync(work, { recursive: true, force: true });
    }
  });
});

describe("proof-standalone.mts", () => {
  test("isEphemeralProofBase refuses ephemeral paths and accepts persistent paths", () => {
    assert.equal(isEphemeralProofBase("/tmp/fudosan-proof"), true);
    assert.equal(isEphemeralProofBase("/private/tmp/fudosan-proof"), true);
    assert.equal(isEphemeralProofBase("/var/folders/ab/cd/T/proof"), true);
    assert.equal(isEphemeralProofBase("/tmp"), true);
    assert.equal(isEphemeralProofBase("/opt/persistent/fudosan-step1-proof"), false);
  });

  test("buildMinimalNbbEdn pins the expected KOTOBA_SHA and 4 libraries", () => {
    const edn = buildMinimalNbbEdn();
    assert.ok(edn.includes(`:git/sha "${KOTOBA_SHA}"`));
    for (const lib of ["lib/kotoba.text", "lib/kotoba.coll", "lib/kotoba.edn", "lib/kotoba.test"]) {
      assert.ok(edn.includes(lib));
    }
  });

  test("CLI rejects ephemeral PROOF_BASE and missing KOTOBA_HOME/bin/kbb", () => {
    const ephemeralRes = spawnSync(process.execPath, [join(SCRIPTS_DIR, "proof-standalone.mts")], {
      encoding: "utf8",
      env: { ...process.env, PROOF_BASE: "/tmp/ephemeral-proof-test" },
      shell: false,
    });
    assert.equal(ephemeralRes.status, 1);
    assert.match(ephemeralRes.stderr, /is ephemeral; use a persistent dir/);

    const persistentRoot = mkdtempSync(join(PERSISTENT_TEST_BASE, ".proof-test-"));
    try {
      const proofBase = join(persistentRoot, "proof");
      const missingKbbRes = spawnSync(
        process.execPath,
        [join(SCRIPTS_DIR, "proof-standalone.mts")],
        {
          encoding: "utf8",
          env: {
            ...process.env,
            PROOF_BASE: proofBase,
            KOTOBA_HOME: join(persistentRoot, "missing-kotoba"),
          },
          shell: false,
        },
      );
      assert.equal(missingKbbRes.status, 1);
      assert.match(missingKbbRes.stderr, /proof: kbb not found/);
    } finally {
      rmSync(persistentRoot, { recursive: true, force: true });
    }
  });

  test("runs full deterministic proof against local git repo and catches run-to-run drift", () => {
    const persistentRoot = mkdtempSync(join(PERSISTENT_TEST_BASE, ".proof-test-"));
    try {
      const originRepo = join(persistentRoot, "origin-repo");
      const kotobaHome = join(persistentRoot, "kotoba");
      const proofBase = join(persistentRoot, "proof-base");
      const counterFile = join(persistentRoot, "counter.txt");

      mkdirSync(originRepo, { recursive: true });
      mkdirSync(join(kotobaHome, "bin"), { recursive: true });

      // Initialize a local git repo on branch main with one commit.
      execFileSync("git", ["init", "-b", "main", originRepo], { encoding: "utf8" });
      execFileSync("git", ["-C", originRepo, "config", "user.email", "test@example.com"]);
      execFileSync("git", ["-C", originRepo, "config", "user.name", "Test"]);
      writeFileSync(join(originRepo, "README.md"), "# fixture\n", "utf8");
      execFileSync("git", ["-C", originRepo, "add", "README.md"]);
      execFileSync("git", ["-C", originRepo, "commit", "-m", "fixture commit"]);

      writeExecutableNodeScript(
        join(kotobaHome, "bin", "kbb"),
        [
          'import { readFileSync, writeFileSync } from "node:fs";',
          "const args = process.argv.slice(2);",
          'if (args.includes("-M:dev:run")) {',
          '  if (process.env.MOCK_DEMO_EMPTY === "1") {',
          '    process.stdout.write("no heading here\\n");',
          "  } else {",
          '    process.stdout.write("== synthetic demo heading\\n");',
          "  }",
          "  process.exit(0);",
          "}",
          'if (args.includes("-M:dev:physai-test")) {',
          '  const counterPath = process.env.MOCK_COUNTER_FILE ?? "";',
          "  let count = 0;",
          "  if (counterPath) {",
          '    try { count = Number(readFileSync(counterPath, "utf8").trim()) || 0; } catch {}',
          "    count += 1;",
          "    writeFileSync(counterPath, String(count), \"utf8\");",
          "  }",
          '  if (process.env.MOCK_DRIFT === "1" && count === 2) {',
          '    process.stdout.write("kbb test: 80 tests / 312 pass, 1 fail, 0 error\\n");',
          "  } else {",
          '    process.stdout.write("kbb test: 80 tests / 313 pass, 0 fail, 0 error\\n");',
          "  }",
          "  process.exit(0);",
          "}",
          "process.exit(2);",
        ].join("\n"),
      );
      writeFileSync(join(kotobaHome, "bin", "kbb_deps.cljk"), "; stub\n", "utf8");

      const nodeBinDir = dirname(process.execPath);
      const baseEnv: NodeJS.ProcessEnv = {
        ...process.env,
        PATH: [nodeBinDir, process.env.PATH ?? ""].filter(Boolean).join(delimiter),
        PROOF_BASE: proofBase,
        PROOF_REF: "main",
        KOTOBA_HOME: kotobaHome,
        MOCK_COUNTER_FILE: counterFile,
      };

      const stdoutChunks: string[] = [];
      const result = runProofStandalone({
        env: baseEnv,
        homeDir: persistentRoot,
        repoUrl: originRepo,
        stdout: (chunk) => stdoutChunks.push(chunk),
      });

      assert.equal(result.total1, "kbb test: 80 tests / 313 pass, 0 fail, 0 error");
      assert.equal(result.total2, result.total1);
      assert.equal(result.demoFirst, "== synthetic demo heading");
      assert.ok(existsSync(join(proofBase, "kbb-home", "nbb.edn")));
      const logContent = readFileSync(result.logFile, "utf8");
      assert.match(logContent, /SECOND_BUILD_SAME=yes/);
      assert.match(stdoutChunks.join(""), /=== proof PASSED ===/);

      // Negative control: second build drift fails loudly.
      writeFileSync(counterFile, "0", "utf8");
      assert.throws(
        () =>
          runProofStandalone({
            env: { ...baseEnv, PROOF_KEEP: "1", MOCK_DRIFT: "1" },
            homeDir: persistentRoot,
            repoUrl: originRepo,
            stdout: () => {},
          }),
        (err: unknown) =>
          err instanceof ProofStandaloneError && /SECOND_BUILD_SAME=no/.test(err.message),
      );

      // Negative control: missing '== ' demo line fails loudly.
      writeFileSync(counterFile, "0", "utf8");
      assert.throws(
        () =>
          runProofStandalone({
            env: { ...baseEnv, PROOF_KEEP: "1", MOCK_DEMO_EMPTY: "1" },
            homeDir: persistentRoot,
            repoUrl: originRepo,
            stdout: () => {},
          }),
        (err: unknown) =>
          err instanceof ProofStandaloneError && /produced no '== ' demo line/.test(err.message),
      );
    } finally {
      rmSync(persistentRoot, { recursive: true, force: true });
    }
  });
});

describe("Canonical Zero-.sh / Zero-.mjs / pnpm hygiene invariant", () => {
  test("repository tracks zero .sh files and passes check-hygiene.mts", async () => {
    const trackedSh = execFileSync("git", ["-C", REPO_ROOT, "ls-files", "--", "*.sh"], {
      encoding: "utf8",
    })
      .split(/\r?\n/)
      .filter(Boolean);
    assert.deepEqual(trackedSh, []);

    const report = await runHygieneCheck(REPO_ROOT);
    assert.equal(report.ok, true, JSON.stringify(report.errors));
    assert.deepEqual(report.shFiles, []);
    assert.deepEqual(report.mjsFiles, []);
    assert.deepEqual(report.badLocks, []);
    assert.deepEqual(report.legacyToolCalls, []);
    assert.ok(report.pnpmLocks.includes("pnpm-lock.yaml"));
  });
});
