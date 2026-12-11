#!/usr/bin/env node
/**
 * scripts/setup.mts -- one-command standalone setup for cloud-itonami-isic-6810
 * (M2/M4 step 1).
 *
 *   node scripts/setup.mts
 *
 * Resolves dependencies (git coordinates only, no monorepo), seeds the
 * in-memory demo store (realty.store/seed-db -- there is no database),
 * and runs the demo (realty.sim). Docker is not used.
 *
 * Prerequisites: git, Java 21+ (for the kbb engine's nbb-deps bootstrap),
 * and kbb. If kbb is not on PATH, this script tries the kotoba monorepo
 * checkout at $KBB_HOME (default ~/github/repos/kotoba-lang/kotoba) and
 * fails with the exact missing command otherwise -- it does not download
 * a different runner.
 */
import { spawnSync, type StdioOptions } from "node:child_process";
import { accessSync, constants, statSync } from "node:fs";
import { homedir } from "node:os";
import { delimiter, dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const HOMEBREW_OPENJDK = "/opt/homebrew/opt/openjdk";

export class SetupError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SetupError";
  }
}

export interface SetupExecOptions {
  readonly cwd: string;
  readonly env: NodeJS.ProcessEnv;
  readonly stdio: StdioOptions;
}

export type SetupRunner = (
  command: string,
  args: readonly string[],
  options: SetupExecOptions,
) => { readonly status: number | null; readonly error?: Error };

export interface SetupOptions {
  readonly env?: NodeJS.ProcessEnv;
  readonly homeDir?: string;
  readonly repoRoot?: string;
  readonly homebrewJavaHome?: string;
  readonly runCommand?: SetupRunner;
  readonly log?: (line: string) => void;
}

export function isExecutableFile(filePath: string): boolean {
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

export function isRegularFile(filePath: string): boolean {
  try {
    return statSync(filePath).isFile();
  } catch {
    return false;
  }
}

export function findExecutableOnPath(command: string, pathValue: string | undefined): string | null {
  if (!pathValue) {
    return null;
  }
  for (const dir of pathValue.split(delimiter)) {
    if (!dir) {
      continue;
    }
    const candidate = join(dir, command);
    if (isExecutableFile(candidate)) {
      return candidate;
    }
  }
  return null;
}

export function resolveSetupEnvironment(options: {
  readonly env?: NodeJS.ProcessEnv;
  readonly homeDir?: string;
  readonly homebrewJavaHome?: string;
} = {}): NodeJS.ProcessEnv {
  const home = options.homeDir ?? options.env?.HOME ?? homedir();
  const homebrewJavaHome = options.homebrewJavaHome ?? HOMEBREW_OPENJDK;
  const env: NodeJS.ProcessEnv = { ...(options.env ?? process.env) };

  if (!findExecutableOnPath("git", env.PATH)) {
    throw new SetupError("setup: git not found on PATH");
  }

  // Java: /usr/bin/java on macOS is a stub that prints "Unable to locate a
  // Java Runtime". Use the Homebrew JDK if JAVA_HOME is unset and the stub
  // is what `java` resolves to.
  if (!env.JAVA_HOME && isExecutableFile(join(homebrewJavaHome, "bin", "java"))) {
    env.JAVA_HOME = homebrewJavaHome;
    env.PATH = [join(homebrewJavaHome, "bin"), env.PATH ?? ""].filter(Boolean).join(delimiter);
  }

  // kbb: use PATH, else $KBB_HOME/bin (kotoba monorepo checkout).
  const defaultKotobaHome = join(home, "github", "repos", "kotoba-lang", "kotoba");
  if (!findExecutableOnPath("kbb", env.PATH)) {
    const kbbHome = env.KBB_HOME || defaultKotobaHome;
    const kbbBin = join(kbbHome, "bin", "kbb");
    if (isExecutableFile(kbbBin)) {
      env.PATH = [join(kbbHome, "bin"), env.PATH ?? ""].filter(Boolean).join(delimiter);
      env.KBB_HOME = kbbHome;
    } else {
      throw new SetupError(
        [
          "setup: kbb not found on PATH",
          "setup: install kbb (kotoba-lang/kotoba bin/kbb, engine",
          "setup: kotoba-lang/org-babashka-nbb/cli.js) or set KBB_HOME",
          "setup: to a kotoba checkout containing bin/kbb",
        ].join("\n"),
      );
    }
  }

  if (!env.KBB_ENGINE) {
    // Engine: $KBB_HOME/../org-babashka-nbb/cli.js (orgs/kotoba-lang layout),
    // or an existing west sibling checkout.
    const candidates = [
      join(env.KBB_HOME || defaultKotobaHome, "..", "org-babashka-nbb", "cli.js"),
      join(home, "github", "repos", "kotoba-lang", "org-babashka-nbb", "cli.js"),
    ];
    for (const candidate of candidates) {
      if (isRegularFile(candidate)) {
        env.KBB_ENGINE = candidate;
        break;
      }
    }
  }

  // The kotoba monorepo's implicit-stdlib bootstrap (bin/kbb stdlib_tail)
  // tries to clone the deleted kotoba-lang/text.git repo and fails. Skip
  // it: this repo's own nbb.edn already names kotoba.lang.text as a git
  // coordinate, which is all the engine needs to load kbb_deps.cljk.
  env.KBB_NO_STDLIB = "1";

  return env;
}

function defaultRunCommand(
  command: string,
  args: readonly string[],
  options: SetupExecOptions,
): { readonly status: number | null; readonly error?: Error } {
  const result = spawnSync(command, [...args], {
    cwd: options.cwd,
    env: options.env,
    stdio: options.stdio,
    shell: false,
  });
  return { status: result.status, error: result.error };
}

export function runSetup(options: SetupOptions = {}): NodeJS.ProcessEnv {
  const repoRoot = options.repoRoot ?? REPO_ROOT;
  const runCommand = options.runCommand ?? defaultRunCommand;
  const log = options.log ?? ((line: string) => process.stdout.write(`${line}\n`));

  const env = resolveSetupEnvironment({
    env: options.env,
    homeDir: options.homeDir,
    homebrewJavaHome: options.homebrewJavaHome,
  });

  log("setup: resolving dependencies (kbb -Spath -M:dev:test)");
  const resolveRes = runCommand("kbb", ["-Spath", "-M:dev:test"], {
    cwd: repoRoot,
    env,
    stdio: ["inherit", "ignore", "inherit"],
  });
  if (resolveRes.error || resolveRes.status !== 0) {
    throw new SetupError(
      `setup: kbb -Spath -M:dev:test failed (exit ${String(resolveRes.status ?? "error")})`,
    );
  }

  log("setup: seeded demo store is in-memory (realty.store/seed-db);");
  log("setup: no database to seed.");

  log("setup: running demo (kbb -M:dev:run)");
  const runRes = runCommand("kbb", ["-M:dev:run"], {
    cwd: repoRoot,
    env,
    stdio: "inherit",
  });
  if (runRes.error || runRes.status !== 0) {
    throw new SetupError(
      `setup: kbb -M:dev:run failed (exit ${String(runRes.status ?? "error")})`,
    );
  }

  log("setup: done. Tests: kbb -M:dev:physai-test");
  return env;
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
    runSetup();
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    process.stderr.write(`${message}\n`);
    process.exit(1);
  }
}
