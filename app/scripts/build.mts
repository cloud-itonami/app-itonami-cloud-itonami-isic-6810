// Static build: dist/ holds the whole app for the Tauri v3 shell and for a
// plain static host. No bundler and no runtime dependency.
// - The shared Kotoba client runtime is copied from vendor/ only if its digest
//   matches vendor/PINS.json.
// - descriptor.json is validated by that runtime, and the page and Tauri CSP
//   must carry exactly the connect-src it derives from the declared operations.
// - The jurisdiction catalog is read from realty.facts (../src/realty/facts.cljk),
//   the actor's own spec-basis table, and becomes an ES module, so the page needs
//   no fetch and the app never carries a second copy of the catalog.
import { mkdir, copyFile, readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve, join } from "node:path";
import { createHash } from "node:crypto";
import { clientRuntimeProblems, clientRuntimeConnectSrc } from "../vendor/kotoba-client-runtime.js";
import { readDef } from "./edn.mts";

interface PackageMeta {
  version: string;
  itonami: {
    id: string;
    title: string;
  };
}

interface RuntimePins {
  files: Record<string, string>;
}

interface DescriptorOperation {
  capability: string;
  [key: string]: unknown;
}

interface Descriptor {
  operations: DescriptorOperation[];
  [key: string]: unknown;
}

interface TauriConfig {
  app: {
    security: {
      csp: string;
    };
  };
}

interface JurisdictionSpec {
  name?: string;
  "owner-authority"?: string;
  provenance?: string;
  "required-docs"?: unknown[];
  [key: string]: unknown;
}

const root = fileURLToPath(new URL("../", import.meta.url));
const out = resolve(root, "dist");
const meta = JSON.parse(await readFile(resolve(root, "package.json"), "utf8")) as PackageMeta;
const app = meta.itonami;
const sha = (bytes: Buffer | string): string => createHash("sha256").update(bytes).digest("hex");

const pins = JSON.parse(await readFile(resolve(root, "vendor/PINS.json"), "utf8")) as RuntimePins;
for (const [name, digest] of Object.entries(pins.files)) {
  if (sha(await readFile(resolve(root, "vendor", name))) !== digest) {
    throw new Error(`canonical runtime pin drift: ${name}`);
  }
}

const descriptor = JSON.parse(
  await readFile(resolve(root, "src/descriptor.json"), "utf8"),
) as Descriptor;
const capabilities = descriptor.operations.map((op) => op.capability);
const problems = clientRuntimeProblems(descriptor, capabilities, []);
if (problems.length) throw new Error(`invalid descriptor: ${JSON.stringify(problems)}`);
export const connectSrc: string = clientRuntimeConnectSrc(descriptor, capabilities, [], []).replace(
  /^connect-src /,
  "",
);
export const CSP: string = `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src ipc: http://ipc.localhost ${connectSrc}; object-src 'none'; frame-src 'none'; base-uri 'none'; form-action 'none'`;
const html = await readFile(resolve(root, "src/index.html"), "utf8");
if (!html.includes(`content="${CSP}"`)) {
  throw new Error("index.html CSP is not the one derived from descriptor.json");
}
const conf = JSON.parse(
  await readFile(resolve(root, "src-tauri/tauri.conf.json"), "utf8"),
) as TauriConfig;
if (conf.app.security.csp !== CSP) {
  throw new Error("tauri.conf.json CSP is not the one derived from descriptor.json");
}

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
const sources = [
  "index.html",
  "style.css",
  "app.js",
  "store.js",
  "records.js",
  "closing.js",
  "lookup.js",
] as const;
for (const name of sources) await copyFile(resolve(root, "src", name), join(out, name));
for (const name of Object.keys(pins.files)) {
  await copyFile(resolve(root, "vendor", name), join(out, name));
}
await writeFile(join(out, "descriptor.json"), `${JSON.stringify(descriptor, null, 2)}\n`);
await writeFile(join(out, "descriptor.js"), `export default ${JSON.stringify(descriptor)};\n`);
const factsPath = resolve(root, "../src/realty/facts.cljk");
const factsSource = await readFile(factsPath);
const catalog = readDef(factsSource.toString("utf8"), "catalog") as Record<
  string,
  JurisdictionSpec
>;
for (const [iso, spec] of Object.entries(catalog)) {
  if (
    !spec.name ||
    !spec["owner-authority"] ||
    !spec.provenance ||
    !Array.isArray(spec["required-docs"])
  ) {
    throw new Error(`realty.facts ${iso} lacks a spec-basis`);
  }
}
const facts = { source: "src/realty/facts.cljk", sha256: sha(factsSource), catalog };
await writeFile(join(out, "jurisdictions.js"), `export default ${JSON.stringify(facts)};\n`);

const names = [
  ...sources,
  ...Object.keys(pins.files),
  "descriptor.json",
  "descriptor.js",
  "jurisdictions.js",
];
const files: Record<string, string> = {};
for (const name of names) files[name] = sha(await readFile(join(out, name)));
await writeFile(
  join(out, "release.json"),
  `${JSON.stringify(
    {
      schema: "awai.app.artifact.v1",
      id: app.id,
      version: meta.version,
      tauri: "3.0.0-alpha.6",
      runtimePins: pins,
      facts: { source: facts.source, sha256: facts.sha256 },
      files,
    },
    null,
    2,
  )}\n`,
);
console.log(`${app.title} static build: ${names.length} pinned files`);
