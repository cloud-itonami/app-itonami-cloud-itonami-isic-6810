// Repository hygiene gate: enforces zero tracked .sh/.mjs files, zero forbidden lockfiles,
// zero legacy npm/yarn calls in package.json, app/package.json, and .github/workflows/*.yml,
// and presence of pnpm-lock.yaml + pnpm@10.17.1 packageManager pin.
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const EXPECTED_PACKAGE_MANAGER = "pnpm@10.17.1";
const FORBIDDEN_LOCKFILES = new Set(["package-lock.json", "yarn.lock", "bun.lock"]);
const LEGACY_PM_CALL_RE = /(?<![A-Za-z0-9_-])(?:npm|yarn)\s+/;

export interface LegacyToolFinding {
  file: string;
  line: number;
  text: string;
}

export interface HygieneSummary {
  ok: boolean;
  trackedCount: number;
  shFiles: string[];
  mjsFiles: string[];
  badLocks: string[];
  pnpmLocks: string[];
  legacyToolCalls: LegacyToolFinding[];
  packageManagers: Record<string, string>;
  errors: string[];
}

const defaultRepoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

export async function runHygieneCheck(repoRoot: string = defaultRepoRoot): Promise<HygieneSummary> {
  const raw = execFileSync("git", ["-C", repoRoot, "ls-files", "-z"], {
    encoding: "utf8",
  });
  const tracked = raw.split("\0").filter(Boolean).sort();

  const shFiles = tracked.filter((f) => f.endsWith(".sh"));
  const mjsFiles = tracked.filter((f) => f.endsWith(".mjs"));
  const badLocks = tracked.filter((f) => FORBIDDEN_LOCKFILES.has(basename(f)));
  const pnpmLocks = tracked.filter((f) => basename(f) === "pnpm-lock.yaml");

  const scannedFiles = tracked.filter(
    (f) =>
      f === "package.json" ||
      f === "app/package.json" ||
      (f.startsWith(".github/workflows/") && f.endsWith(".yml")),
  );

  const legacyToolCalls: LegacyToolFinding[] = [];
  for (const rel of scannedFiles) {
    const content = await readFile(join(repoRoot, rel), "utf8");
    const lines = content.split(/\r?\n/);
    for (let idx = 0; idx < lines.length; idx++) {
      const line = lines[idx];
      if (LEGACY_PM_CALL_RE.test(line)) {
        legacyToolCalls.push({
          file: rel,
          line: idx + 1,
          text: line.trim(),
        });
      }
    }
  }

  const packageManagers: Record<string, string> = {};
  for (const pkgPath of ["package.json", "app/package.json"]) {
    const pkg = JSON.parse(await readFile(join(repoRoot, pkgPath), "utf8")) as {
      packageManager?: string;
    };
    packageManagers[pkgPath] = String(pkg.packageManager ?? "");
  }

  const errors: string[] = [];
  if (shFiles.length > 0) {
    errors.push(`Tracked .sh files forbidden: ${shFiles.join(", ")}`);
  }
  if (mjsFiles.length > 0) {
    errors.push(`Tracked .mjs files forbidden: ${mjsFiles.join(", ")}`);
  }
  if (badLocks.length > 0) {
    errors.push(`Forbidden lockfiles tracked: ${badLocks.join(", ")}`);
  }
  if (!pnpmLocks.includes("pnpm-lock.yaml")) {
    errors.push("Root pnpm-lock.yaml is missing from tracked files");
  }
  if (legacyToolCalls.length > 0) {
    errors.push(
      `Legacy npm/yarn calls found: ${legacyToolCalls.map((f) => `${f.file}:${f.line}`).join(", ")}`,
    );
  }
  for (const [pkgPath, pm] of Object.entries(packageManagers)) {
    if (pm !== EXPECTED_PACKAGE_MANAGER) {
      errors.push(`${pkgPath} packageManager mismatch: expected ${EXPECTED_PACKAGE_MANAGER}, got ${pm}`);
    }
  }

  return {
    ok: errors.length === 0,
    trackedCount: tracked.length,
    shFiles,
    mjsFiles,
    badLocks,
    pnpmLocks,
    legacyToolCalls,
    packageManagers,
    errors,
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const summary = await runHygieneCheck();
  console.log(JSON.stringify(summary, null, 2));
  if (!summary.ok) {
    process.exit(1);
  }
}
