#!/usr/bin/env node
/**
 * scripts/proof-standalone.mts -- reproducible step-1 proof (AWAI-3719 M2/M4 step 1).
 *
 *   node scripts/proof-standalone.mts
 *
 * Anyone can re-run the PR#23 step-1 proof from this one script:
 *   1. fresh clone into a PERSISTENT directory outside the monorepo
 *      ($HOME/fudosan-step1-proof by default; never /tmp or $TMPDIR),
 *   2. minimal KBB_HOME built under that same persistent directory
 *      (the earlier proof used /var/folders/.../T/kbb-home, which is
 *      ephemeral and is gone after a restart -- this script never
 *      defaults to an ephemeral KBB_HOME),
 *   3. `kbb -M:dev:physai-test` (80 tests / 313 pass, 0 fail, 0 error),
 *   4. `kbb -M:dev:run` demo (first "== " line verbatim),
 *   5. `kbb -M:dev:physai-test` a SECOND time, asserting the TOTAL line
 *      is identical to the first run (second-build same result).
 *
 * Docker is not used. Steps 6/10 and Stripe are out of scope for
 * step 1 and are untouched by this script (no Stripe links, no
 * checkout code, no docs edits).
 *
 * Environment overrides (all optional):
 *   PROOF_BASE   persistent proof root  (default: $HOME/fudosan-step1-proof)
 *   PROOF_REF    git ref to check out in the fresh clone
 *                (default: main; use e.g. efb7e5e65e3f9fa05c688bbe898536394af863f4
 *                to reproduce the PR#23 merge base exactly)
 *   KOTOBA_HOME  kotoba checkout providing bin/kbb (default:
 *                $HOME/github/repos/kotoba-lang/kotoba)
 *   PROOF_KEEP=1 keep the clone/KBB_HOME instead of cleaning first
 */
import { spawnSync } from "node:child_process";
import {
  accessSync,
  appendFileSync,
  chmodSync,
  constants,
  copyFileSync,
  existsSync,
  mkdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { homedir } from "node:os";
import { delimiter, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const DEFAULT_REPO_URL =
  "https://github.com/cloud-itonami/app-itonami-cloud-itonami-isic-6810.git";
export const KOTOBA_SHA = "7e1dbe0aece831138e6106c59d2b26375d0f60c4";

const HOMEBREW_OPENJDK = "/opt/homebrew/opt/openjdk";

export class ProofStandaloneError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ProofStandaloneError";
  }
}

export interface ProofOptions {
  readonly env?: NodeJS.ProcessEnv;
  readonly homeDir?: string;
  readonly repoUrl?: string;
  readonly platform?: NodeJS.Platform;
  readonly homebrewJavaHome?: string;
  readonly stdout?: (chunk: string) => void;
}

export interface ProofResult {
  readonly proofBase: string;
  readonly cloneDir: string;
  readonly kbbHome: string;
  readonly logFile: string;
  readonly headSha: string;
  readonly total1: string;
  readonly total2: string;
  readonly demoFirst: string;
}

function isExecutableFile(filePath: string): boolean {
  try {
    const stat = statSync(filePath);
    if (!stat.isFile()) {
      return false;
    }
    accessSync(filePath, constants.X_OK);
    return true;
  } catch {
    return false;
  }
}

function isRegularFile(filePath: string): boolean {
  try {
    return statSync(filePath).isFile();
  } catch {
    return false;
  }
}

export function isEphemeralProofBase(proofBase: string): boolean {
  const candidates = [proofBase, resolve(proofBase)];
  return candidates.some(
    (candidate) =>
      candidate === "/tmp" ||
      candidate === "/private/tmp" ||
      candidate.startsWith("/var/folders/") ||
      candidate.startsWith("/tmp/") ||
      candidate.startsWith("/private/tmp/"),
  );
}

export function buildMinimalNbbEdn(kotobaSha: string = KOTOBA_SHA): string {
  return [
    '{:paths ["src"]',
    ` :deps {io.github.kotoba-lang/text {:git/url "https://github.com/kotoba-lang/kotoba.git" :git/sha "${kotobaSha}" :deps/root "lib/kotoba.text"}`,
    `        io.github.kotoba-lang/coll {:git/url "https://github.com/kotoba-lang/kotoba.git" :git/sha "${kotobaSha}" :deps/root "lib/kotoba.coll"}`,
    `        io.github.kotoba-lang/edn {:git/url "https://github.com/kotoba-lang/kotoba.git" :git/sha "${kotobaSha}" :deps/root "lib/kotoba.edn"}`,
    `        io.github.kotoba-lang/test {:git/url "https://github.com/kotoba-lang/kotoba.git" :git/sha "${kotobaSha}" :deps/root "lib/kotoba.test"}}}`,
    "",
  ].join("\n");
}

function resolveJavaHome(
  env: NodeJS.ProcessEnv,
  platform: NodeJS.Platform,
  homebrewJavaHome: string,
): string {
  if (env.JAVA_HOME) {
    return env.JAVA_HOME;
  }
  if (isExecutableFile(join(homebrewJavaHome, "bin", "java"))) {
    return homebrewJavaHome;
  }
  if (platform === "darwin" && isExecutableFile("/usr/libexec/java_home")) {
    const v21 = spawnSync("/usr/libexec/java_home", ["-v", "21"], {
      encoding: "utf8",
      shell: false,
    });
    if (v21.status === 0 && v21.stdout.trim()) {
      return v21.stdout.trim();
    }
    const fallback = spawnSync("/usr/libexec/java_home", [], {
      encoding: "utf8",
      shell: false,
    });
    if (fallback.status === 0 && fallback.stdout.trim()) {
      return fallback.stdout.trim();
    }
  }
  return "";
}

function runChecked(
  command: string,
  args: readonly string[],
  options: { readonly cwd?: string; readonly env: NodeJS.ProcessEnv },
): { readonly stdout: string; readonly stderr: string; readonly combined: string } {
  const result = spawnSync(command, [...args], {
    cwd: options.cwd,
    env: options.env,
    encoding: "utf8",
    shell: false,
  });
  const stdout = result.stdout ?? "";
  const stderr = result.stderr ?? "";
  if (result.error || result.status !== 0) {
    const detail = result.error ? result.error.message : stderr.trim() || stdout.trim();
    throw new ProofStandaloneError(
      `proof: command failed (${command} ${args.join(" ")}): ${detail}`,
    );
  }
  return { stdout, stderr, combined: `${stdout}${stderr}` };
}

export function runProofStandalone(options: ProofOptions = {}): ProofResult {
  const baseEnv = options.env ?? process.env;
  const home = options.homeDir ?? baseEnv.HOME ?? homedir();
  const platform = options.platform ?? process.platform;
  const homebrewJavaHome = options.homebrewJavaHome ?? HOMEBREW_OPENJDK;
  const writeStdout = options.stdout ?? ((chunk: string) => process.stdout.write(chunk));

  const repoUrl = options.repoUrl ?? baseEnv.PROOF_REPO_URL ?? DEFAULT_REPO_URL;
  const proofBase = baseEnv.PROOF_BASE || join(home, "fudosan-step1-proof");
  const proofRef = baseEnv.PROOF_REF || "main";
  const kotobaHome = baseEnv.KOTOBA_HOME || join(home, "github", "repos", "kotoba-lang", "kotoba");
  const cloneDir = join(proofBase, "proof-empty", "app-itonami-cloud-itonami-isic-6810");
  const kbbHomePersistent = join(proofBase, "kbb-home");
  const logFile = join(proofBase, "proof.log");

  // --- persistent-location guard: refuse ephemeral proof locations --------
  if (isEphemeralProofBase(proofBase)) {
    throw new ProofStandaloneError(
      [
        `proof: PROOF_BASE=${proofBase} is ephemeral; use a persistent dir`,
        "proof: unset PROOF_BASE or set it under $HOME (e.g. $HOME/fudosan-step1-proof)",
      ].join("\n"),
    );
  }

  mkdirSync(proofBase, { recursive: true });

  // Record the inherited environment verbatim before we override anything,
  // so the report shows what the caller had vs. what the proof uses.
  const inheritedKbbHome = baseEnv.KBB_HOME || "<unset>";

  const env: NodeJS.ProcessEnv = { ...baseEnv };

  // --- Java (macOS /usr/bin/java is a stub; use the Homebrew JDK) ---------
  const javaHome = resolveJavaHome(env, platform, homebrewJavaHome);
  env.JAVA_HOME = javaHome;
  if (javaHome) {
    env.PATH = [join(javaHome, "bin"), env.PATH ?? ""].filter(Boolean).join(delimiter);
  }

  // --- engine + persistent minimal KBB_HOME --------------------------------
  env.KBB_NO_STDLIB = "1";
  if (!env.KBB_ENGINE) {
    const siblingEngine = join(kotobaHome, "..", "org-babashka-nbb", "cli.js");
    const defaultEngine = join(home, "github", "repos", "kotoba-lang", "org-babashka-nbb", "cli.js");
    if (isRegularFile(siblingEngine)) {
      env.KBB_ENGINE = siblingEngine;
    } else if (isRegularFile(defaultEngine)) {
      env.KBB_ENGINE = defaultEngine;
    }
  }

  // Always use the persistent KBB_HOME under PROOF_BASE, never an inherited
  // ephemeral one (e.g. /var/folders/.../T/kbb-home).
  env.KBB_HOME = kbbHomePersistent;
  const kbbBinDir = join(kbbHomePersistent, "bin");
  mkdirSync(kbbBinDir, { recursive: true });

  const targetKbb = join(kbbBinDir, "kbb");
  if (!isExecutableFile(targetKbb)) {
    const sourceKbb = join(kotobaHome, "bin", "kbb");
    const sourceKbbDeps = join(kotobaHome, "bin", "kbb_deps.cljk");
    if (!isExecutableFile(sourceKbb)) {
      throw new ProofStandaloneError(
        [
          `proof: kbb not found (KOTOBA_HOME=${kotobaHome}); set KOTOBA_HOME to a`,
          "proof: kotoba checkout containing bin/kbb",
        ].join("\n"),
      );
    }
    copyFileSync(sourceKbb, targetKbb);
    chmodSync(targetKbb, 0o755);
    copyFileSync(sourceKbbDeps, join(kbbBinDir, "kbb_deps.cljk"));
  }
  env.PATH = [kbbBinDir, env.PATH ?? ""].filter(Boolean).join(delimiter);

  // Minimal persistent nbb.edn (same pins as the repo's own nbb.edn).
  writeFileSync(join(kbbHomePersistent, "nbb.edn"), buildMinimalNbbEdn(KOTOBA_SHA), "utf8");

  // --- fresh clone outside the monorepo ------------------------------------
  if (existsSync(cloneDir) && env.PROOF_KEEP !== "1") {
    rmSync(cloneDir, { recursive: true, force: true });
  }
  if (!existsSync(join(cloneDir, ".git"))) {
    mkdirSync(join(proofBase, "proof-empty"), { recursive: true });
    runChecked("git", ["clone", repoUrl, cloneDir], { env });
  }

  runChecked("git", ["fetch", "origin", "+refs/heads/*:refs/remotes/origin/*"], {
    cwd: cloneDir,
    env,
  });
  const originCheckout = spawnSync("git", ["checkout", "--detach", `origin/${proofRef}`], {
    cwd: cloneDir,
    env,
    encoding: "utf8",
    shell: false,
  });
  if (originCheckout.error || originCheckout.status !== 0) {
    runChecked("git", ["checkout", "--detach", proofRef], { cwd: cloneDir, env });
  }

  const headSha = runChecked("git", ["-C", cloneDir, "rev-parse", "HEAD"], { env }).stdout.trim();

  const logTee = (line: string, echo = true): void => {
    appendFileSync(logFile, `${line}\n`, "utf8");
    if (echo) {
      writeStdout(`${line}\n`);
    }
  };

  // First write truncates the log; every later write appends.
  writeFileSync(logFile, `proof: PROOF_BASE  : ${proofBase}\n`, "utf8");
  logTee(`proof: fresh clone  : ${cloneDir}`);
  logTee(`proof: HEAD        : ${headSha}`);
  logTee(`proof: JAVA_HOME=${env.JAVA_HOME ?? ""}`);
  logTee(`proof: KBB_NO_STDLIB=${env.KBB_NO_STDLIB ?? ""}`);
  logTee(`proof: KBB_HOME=${env.KBB_HOME}`);
  logTee(`proof: KBB_HOME inherited (before override): ${inheritedKbbHome}`);
  logTee(`proof: KBB_ENGINE=${env.KBB_ENGINE || "<unset>"}`);
  logTee("proof: commands:");
  logTee(`  cd ${cloneDir}`);
  logTee("  kbb -M:dev:physai-test");
  logTee("  kbb -M:dev:run");
  logTee("  kbb -M:dev:physai-test   # second build");

  const runPhysaiTest = (): string => {
    const res = spawnSync("kbb", ["-M:dev:physai-test"], {
      cwd: cloneDir,
      env,
      encoding: "utf8",
      shell: false,
    });
    const combined = `${res.stdout ?? ""}${res.stderr ?? ""}`;
    if (combined) {
      appendFileSync(logFile, combined, "utf8");
    }
    if (res.error || res.status !== 0) {
      throw new ProofStandaloneError(
        `proof: kbb -M:dev:physai-test failed (exit ${String(res.status ?? "error")})`,
      );
    }
    const matchingLines = combined
      .split(/\r?\n/)
      .filter((line) => line.startsWith("kbb test: "));
    if (matchingLines.length === 0) {
      throw new ProofStandaloneError("proof: kbb -M:dev:physai-test produced no TOTAL line");
    }
    return matchingLines.join("\n");
  };

  logTee("=== RUN 1: kbb -M:dev:physai-test ===");
  const total1 = runPhysaiTest();
  logTee(`TOTAL1: ${total1}`);

  logTee("=== DEMO: kbb -M:dev:run ===");
  const demoLog = join(proofBase, "demo.log");
  writeFileSync(demoLog, "", "utf8");
  const demoRes = spawnSync("kbb", ["-M:dev:run"], {
    cwd: cloneDir,
    env,
    encoding: "utf8",
    shell: false,
  });
  const demoCombined = `${demoRes.stdout ?? ""}${demoRes.stderr ?? ""}`;
  appendFileSync(demoLog, demoCombined, "utf8");
  appendFileSync(logFile, demoCombined, "utf8");
  if (demoRes.error || demoRes.status !== 0) {
    throw new ProofStandaloneError(
      `proof: kbb -M:dev:run failed (exit ${String(demoRes.status ?? "error")})`,
    );
  }
  const demoFirst = demoCombined
    .split(/\r?\n/)
    .find((line) => line.startsWith("== "));
  if (!demoFirst) {
    throw new ProofStandaloneError("proof: kbb -M:dev:run produced no '== ' demo line");
  }
  logTee(`DEMO_FIRST: ${demoFirst}`);

  logTee("=== RUN 2: kbb -M:dev:physai-test (second build) ===");
  const total2 = runPhysaiTest();
  logTee(`TOTAL2: ${total2}`);

  if (total1 === total2) {
    logTee("proof: SECOND_BUILD_SAME=yes (TOTAL identical)");
  } else {
    throw new ProofStandaloneError(
      `proof: SECOND_BUILD_SAME=no\nproof: TOTAL1=${total1} TOTAL2=${total2}`,
    );
  }

  logTee("=== proof PASSED ===");
  writeStdout(`proof: log: ${logFile}\n`);

  return {
    proofBase,
    cloneDir,
    kbbHome: kbbHomePersistent,
    logFile,
    headSha,
    total1,
    total2,
    demoFirst,
  };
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
    runProofStandalone();
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    process.stderr.write(`${message}\n`);
    process.exit(1);
  }
}
