#!/usr/bin/env node
/**
 * scripts/verify-release-apk.mts -- verify an Android release APK against an
 * independently approved signing certificate SHA-256 fingerprint, target ABI,
 * and non-debuggable manifest.
 *
 * Usage:
 *   node scripts/verify-release-apk.mts <abi> <apk-path>
 */
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const SUPPORTED_ABIS = ["arm64-v8a", "armeabi-v7a", "x86", "x86_64"] as const;
export type SupportedAbi = (typeof SUPPORTED_ABIS)[number];

const HEX64_RE = /^[0-9A-Fa-f]{64}$/;
const HEX64_LOWER_RE = /^[0-9a-f]{64}$/;

export class VerifyReleaseApkError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "VerifyReleaseApkError";
  }
}

export interface CommandResult {
  readonly status: number | null;
  readonly stdout: string;
  readonly stderr: string;
  readonly error?: Error;
}

export type CommandRunner = (
  command: string,
  args: readonly string[],
  env: NodeJS.ProcessEnv,
) => CommandResult;

export interface VerifyReleaseApkOptions {
  readonly args: readonly string[];
  readonly env?: NodeJS.ProcessEnv;
  readonly cwd?: string;
  readonly runCommand?: CommandRunner;
}

export interface VerifyReleaseApkReport {
  readonly apk: string;
  readonly abi: SupportedAbi;
  readonly bytes: number;
  readonly apkSha256: string;
  readonly debuggable: "no";
  readonly signingCertSha256: string;
}

function defaultRunCommand(
  command: string,
  args: readonly string[],
  env: NodeJS.ProcessEnv,
): CommandResult {
  const result = spawnSync(command, [...args], {
    encoding: "utf8",
    env: { ...env, LC_ALL: "C" },
    shell: false,
  });
  return {
    status: result.status,
    stdout: result.stdout ?? "",
    stderr: result.stderr ?? "",
    error: result.error,
  };
}

export function isSupportedAbi(value: string): value is SupportedAbi {
  return (SUPPORTED_ABIS as readonly string[]).includes(value);
}

export function normalizeCertificatePin(rawPin: string | undefined): string {
  if (!rawPin) {
    throw new VerifyReleaseApkError(
      "AWAI_RELEASE_CERT_SHA256 is required from an independently approved source",
    );
  }
  if (!HEX64_RE.test(rawPin)) {
    throw new VerifyReleaseApkError(
      "AWAI_RELEASE_CERT_SHA256 must contain 64 hexadecimal digits",
    );
  }
  return rawPin.toLowerCase();
}

export function validateBadgingOutput(badging: string, abi: SupportedAbi): void {
  const lines = badging.split(/\r?\n/);
  for (const line of lines) {
    if (line.startsWith("application-debuggable")) {
      throw new VerifyReleaseApkError("APK is debuggable");
    }
  }

  let nativeCodeCount = 0;
  let matches = false;
  const expectedToken = `'${abi}'`;
  for (const line of lines) {
    if (line.startsWith("native-code:")) {
      nativeCodeCount += 1;
      const fields = line.trim().split(/\s+/);
      matches = fields.length === 2 && fields[0] === "native-code:" && fields[1] === expectedToken;
    }
  }

  if (!(nativeCodeCount === 1 && matches)) {
    throw new VerifyReleaseApkError(`APK must contain native code for exactly ${abi}`);
  }
}

export function extractSignerDigest(certsOutput: string): string {
  const lines = certsOutput.split(/\r?\n/);
  let count = 0;
  let digest = "";

  for (const line of lines) {
    if (/^Signer #[0-9]+ certificate SHA-256 digest:/.test(line)) {
      count += 1;
      const fields = line.trim().split(/\s+/);
      if (fields[1] === "#1" && fields.length === 6) {
        digest = fields[5].toLowerCase();
      }
    }
  }

  if (count !== 1 || !HEX64_LOWER_RE.test(digest)) {
    throw new VerifyReleaseApkError(
      "APK must have exactly one signer with a SHA-256 certificate digest",
    );
  }
  return digest;
}

export function verifyReleaseApk(options: VerifyReleaseApkOptions): VerifyReleaseApkReport {
  const { args, env = process.env, cwd = process.cwd(), runCommand = defaultRunCommand } = options;

  if (args.length !== 2) {
    throw new VerifyReleaseApkError("usage: verify-release-apk.mts <abi> <apk-path>");
  }

  const [abiArg, apkArg] = args;
  if (!isSupportedAbi(abiArg)) {
    throw new VerifyReleaseApkError(`unsupported Android ABI: ${abiArg}`);
  }

  const pin = normalizeCertificatePin(env.AWAI_RELEASE_CERT_SHA256);

  // Resolve to an absolute path so an APK name cannot be interpreted as a tool option.
  const apk = resolve(cwd, apkArg);
  let bytes: number;
  try {
    const stat = statSync(apk);
    if (!stat.isFile()) {
      throw new VerifyReleaseApkError(`APK file not found: ${apk}`);
    }
    bytes = stat.size;
  } catch (err: unknown) {
    if (err instanceof VerifyReleaseApkError) {
      throw err;
    }
    throw new VerifyReleaseApkError(`APK file not found: ${apk}`);
  }

  const badgingResult = runCommand("aapt2", ["dump", "badging", apk], env);
  if (badgingResult.error || badgingResult.status !== 0) {
    throw new VerifyReleaseApkError("aapt2 could not read APK badging");
  }
  validateBadgingOutput(badgingResult.stdout, abiArg);

  const certsResult = runCommand("apksigner", ["verify", "--print-certs", apk], env);
  if (certsResult.error || certsResult.status !== 0) {
    throw new VerifyReleaseApkError("APK signature verification failed");
  }
  const digest = extractSignerDigest(certsResult.stdout);

  if (digest !== pin) {
    throw new VerifyReleaseApkError(
      "APK signing certificate SHA-256 does not match the approved fingerprint",
    );
  }

  const apkBytes = readFileSync(apk);
  const apkSha256 = createHash("sha256").update(apkBytes).digest("hex");

  return {
    apk,
    abi: abiArg,
    bytes,
    apkSha256,
    debuggable: "no",
    signingCertSha256: digest,
  };
}

export function formatReport(report: VerifyReleaseApkReport): string {
  return [
    `${report.apkSha256}  ${report.apk}`,
    `bytes: ${report.bytes}`,
    `apk: ${report.apk}`,
    `abi: ${report.abi}`,
    `debuggable: ${report.debuggable}`,
    `signing certificate SHA-256: ${report.signingCertSha256}`,
  ].join("\n") + "\n";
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
    const report = verifyReleaseApk({
      args: process.argv.slice(2),
      env: process.env,
      cwd: process.cwd(),
    });
    process.stdout.write(formatReport(report));
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    process.stderr.write(`verify-release-apk: ${message}\n`);
    process.exit(1);
  }
}
