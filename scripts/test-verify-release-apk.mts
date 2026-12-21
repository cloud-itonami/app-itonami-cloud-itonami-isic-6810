#!/usr/bin/env node
/**
 * scripts/test-verify-release-apk.mts -- fixture-based end-to-end verification
 * of scripts/verify-release-apk.mts without requiring Android SDK Build Tools.
 *
 * Usage:
 *   node scripts/test-verify-release-apk.mts
 */
import { spawnSync } from "node:child_process";
import { chmodSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const VERIFIER_PATH = join(SCRIPT_DIR, "verify-release-apk.mts");

export interface RejectCase {
  readonly name: string;
  readonly expectedStderr: string;
  readonly envOverrides?: Record<string, string | undefined>;
  readonly argsOverride?: readonly string[];
}

export interface SuiteResult {
  readonly passed: readonly string[];
}

function writeExecutableNodeStub(filePath: string, body: string): void {
  const source = `#!/usr/bin/env node\n${body}`;
  writeFileSync(filePath, source, { encoding: "utf8", mode: 0o755 });
  chmodSync(filePath, 0o755);
}

export function createMockAndroidTools(fixturesDir: string): void {
  writeExecutableNodeStub(
    join(fixturesDir, "aapt2"),
    [
      'import { statSync } from "node:fs";',
      "const args = process.argv.slice(2);",
      'if (args.length !== 3 || args[0] !== "dump" || args[1] !== "badging") process.exit(2);',
      "try {",
      "  if (!statSync(args[2]).isFile()) process.exit(2);",
      "} catch {",
      "  process.exit(2);",
      "}",
      'const exitCode = Number(process.env.TEST_AAPT2_EXIT ?? "0");',
      "if (exitCode !== 0) process.exit(exitCode);",
      'process.stdout.write(`${process.env.TEST_BADGING ?? ""}\\n`);',
      "",
    ].join("\n"),
  );

  writeExecutableNodeStub(
    join(fixturesDir, "apksigner"),
    [
      'import { statSync } from "node:fs";',
      "const args = process.argv.slice(2);",
      'if (args.length !== 3 || args[0] !== "verify" || args[1] !== "--print-certs") process.exit(2);',
      "try {",
      "  if (!statSync(args[2]).isFile()) process.exit(2);",
      "} catch {",
      "  process.exit(2);",
      "}",
      'const exitCode = Number(process.env.TEST_SIGNATURE_EXIT ?? "0");',
      "if (exitCode !== 0) process.exit(exitCode);",
      'process.stdout.write(`${process.env.TEST_CERTS ?? ""}\\n`);',
      "",
    ].join("\n"),
  );
}

export function runVerifyReleaseApkSuite(
  writeLine: (line: string) => void = (line) => process.stdout.write(`${line}\n`),
): SuiteResult {
  const fixtures = mkdtempSync(join(process.env.TMPDIR ?? tmpdir(), "verify-release-apk."));
  const passed: string[] = [];

  try {
    createMockAndroidTools(fixtures);

    const nodeBinDir = dirname(process.execPath);
    const pathEntries = [fixtures, nodeBinDir, process.env.PATH ?? ""].filter(Boolean);
    const apk = join(fixtures, "fixture release.apk");
    writeFileSync(apk, "synthetic APK bytes\n", "utf8");

    const pin = "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";
    const matching = `Signer #1 certificate SHA-256 digest: ${pin}`;
    const other =
      "Signer #1 certificate SHA-256 digest: 0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdee";
    const arm64 = "native-code: 'arm64-v8a'";

    const baseEnv: NodeJS.ProcessEnv = {
      ...process.env,
      PATH: pathEntries.join(delimiter),
      TEST_CERTS: matching,
      TEST_BADGING: arm64,
      AWAI_RELEASE_CERT_SHA256: pin.toUpperCase(),
    };

    const runVerifier = (
      args: readonly string[],
      envOverrides: Record<string, string | undefined> = {},
    ) => {
      const env: NodeJS.ProcessEnv = { ...baseEnv };
      for (const [key, value] of Object.entries(envOverrides)) {
        if (value === undefined) {
          delete env[key];
        } else {
          env[key] = value;
        }
      }
      return spawnSync(process.execPath, [VERIFIER_PATH, ...args], {
        encoding: "utf8",
        env,
        shell: false,
      });
    };

    const okResult = runVerifier(["arm64-v8a", apk]);
    if (okResult.status !== 0) {
      throw new Error(
        `FAIL valid ABI case exited ${String(okResult.status)}: ${okResult.stderr}`,
      );
    }
    const lines = okResult.stdout.trimEnd().split(/\r?\n/);
    if (!lines.some((line) => /^[0-9a-fA-F]{64} /.test(line))) {
      throw new Error(`FAIL expected SHA-256 line in stdout: ${okResult.stdout}`);
    }
    for (const expectedLine of [
      "bytes: 20",
      "abi: arm64-v8a",
      "debuggable: no",
      `signing certificate SHA-256: ${pin}`,
    ]) {
      if (!lines.includes(expectedLine)) {
        throw new Error(`FAIL missing expected line "${expectedLine}" in stdout: ${okResult.stdout}`);
      }
    }
    const passMsg = "PASS valid ABI, non-debuggable, matching certificate";
    passed.push(passMsg);
    writeLine(passMsg);

    const rejectCases: readonly RejectCase[] = [
      {
        name: "debug APK",
        expectedStderr: "APK is debuggable",
        envOverrides: { TEST_BADGING: `${arm64}\napplication-debuggable` },
      },
      {
        name: "wrong certificate",
        expectedStderr: "does not match",
        envOverrides: { TEST_CERTS: other },
      },
      {
        name: "wrong ABI",
        expectedStderr: "exactly arm64-v8a",
        envOverrides: { TEST_BADGING: "native-code: 'x86_64'" },
      },
      {
        name: "multiple ABIs",
        expectedStderr: "exactly arm64-v8a",
        envOverrides: { TEST_BADGING: `${arm64} 'x86_64'` },
      },
      {
        name: "missing pin",
        expectedStderr: "independently approved source",
        envOverrides: { AWAI_RELEASE_CERT_SHA256: "" },
      },
      {
        name: "malformed pin",
        expectedStderr: "64 hexadecimal digits",
        envOverrides: { AWAI_RELEASE_CERT_SHA256: "bad" },
      },
      {
        name: "invalid signature",
        expectedStderr: "signature verification failed",
        envOverrides: { TEST_SIGNATURE_EXIT: "1" },
      },
      {
        name: "multiple signers",
        expectedStderr: "exactly one signer",
        envOverrides: {
          TEST_CERTS: `${matching}\nSigner #2 certificate SHA-256 digest: ${pin}`,
        },
      },
      {
        name: "missing args",
        expectedStderr: "usage: verify-release-apk.mts <abi> <apk-path>",
        argsOverride: ["arm64-v8a"],
      },
      {
        name: "unsupported ABI",
        expectedStderr: "unsupported Android ABI: mips",
        argsOverride: ["mips", apk],
      },
      {
        name: "missing APK file",
        expectedStderr: "APK file not found:",
        argsOverride: ["arm64-v8a", join(fixtures, "nonexistent.apk")],
      },
      {
        name: "aapt2 failure",
        expectedStderr: "aapt2 could not read APK badging",
        envOverrides: { TEST_AAPT2_EXIT: "1" },
      },
    ];

    for (const tc of rejectCases) {
      const result = runVerifier(tc.argsOverride ?? ["arm64-v8a", apk], tc.envOverrides);
      if (result.status === 0) {
        throw new Error(`FAIL ${tc.name}: verifier succeeded`);
      }
      if (result.stdout.length > 0) {
        throw new Error(`FAIL ${tc.name}: expected empty stdout, got: ${result.stdout}`);
      }
      if (!result.stderr.includes(tc.expectedStderr)) {
        throw new Error(
          `FAIL ${tc.name}: expected stderr containing "${tc.expectedStderr}", got: ${result.stderr}`,
        );
      }
      const line = `PASS ${tc.name}`;
      passed.push(line);
      writeLine(line);
    }

    return { passed };
  } finally {
    rmSync(fixtures, { recursive: true, force: true });
  }
}

function isMainModule(): boolean {
  const entry = process.argv[1];
  if (!entry) {
    return false;
  }
  return pathToFileURL(resolve(entry)).href === import.meta.url;
}

if (isMainModule()) {
  try {
    runVerifyReleaseApkSuite();
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    process.stderr.write(`${message}\n`);
    process.exit(1);
  }
}
