// The single external operation: a Wikidata query, declared with its exact
// route, sent only after an explicit Allow. Run after `pnpm run build`.
import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { resolve, join } from "node:path";
import { createHash } from "node:crypto";
import * as runtime from "../dist/kotoba-client-runtime.js";
import { buildQuery, lookupUrl, parseResults, lookupOperation, createLookup, decimalsFor, roundCoordinate, RADII_KM } from "../src/lookup.js";

const root = fileURLToPath(new URL("../", import.meta.url));
interface DescriptorLike { profile?: string; operations: Array<Record<string, unknown> & { capability: string; consent?: string; endpoint?: unknown; discovery?: unknown; disclosure?: Record<string, unknown> }>; "local-state": { adapter: string }; [key: string]: unknown }
interface TauriConfLike { identifier?: string; app: { security: { csp: string } } }
const read = (p: string): Promise<string> => readFile(resolve(root, p), "utf8");
const descriptor = JSON.parse(await read("src/descriptor.json")) as DescriptorLike;
const fileRoot = root;
const op = lookupOperation(descriptor);
const capabilities = descriptor.operations.map((o) => o.capability);

test("the descriptor declares one lookup with a fixed route and format, and its disclosure", () => {
  assert.deepEqual(runtime.clientRuntimeProblems(descriptor, capabilities, []), []);
  assert.equal(descriptor.profile, "restricted-wasm-v1");
  assert.equal(descriptor.operations.length, 1);
  assert.equal(op.consent, "each-operation");
  assert.deepEqual(op.endpoint, { origin: "https://query.wikidata.org", routes: [{ method: "GET", path: "/sparql", "query-params": ["query", "format"], "query-values": { format: "json" } }] });
  assert.deepEqual(op["data-categories"], ["location", "ip-address", "user-agent"]);
  assert.equal(op["redirect-origins"], undefined);
  // The sandboxed guest has no storage of its own until the runtime's host-mediated storage (KOTOBA-968).
  assert.equal(descriptor["local-state"].adapter, "memory");
  const d = op.disclosure;
  assert.deepEqual(runtime.clientDisclosureProblems(d), []);
  assert.equal(d.recipient, "Wikimedia Foundation, Inc.");
  assert.equal(d.country, "US");
  assert.equal(d.data[0], "登録した物件のおおよその位置（約 100 m に丸めた緯度と経度）");
  assert.equal(d.note, "物件のおおよその位置（約 100 m 単位）を米国の Wikimedia Foundation に送ります。自宅を登録している場合は、ご注意ください。");
  assert.equal(d.withdrawal, "設定 › 許可した送信");
  const conf = JSON.parse(readFileSync(resolve(root, "src-tauri/tauri.conf.json"), "utf8")) as TauriConfLike;
  assert.equal(d["foreign-info-url"], `https://disclosures.awai.network/${conf.identifier}/foreign-info.html#us`);
});

test("negative controls: the canonical runtime refuses the lookup without a complete disclosure", () => {
  for (const field of ["recipient", "country", "data", "purpose", "frequency", "withdrawal", "foreign-info-url"]) {
    const { [field]: _gone, ...disclosure } = op.disclosure;
    const problems = runtime.clientRuntimeProblems({ ...descriptor, operations: [{ ...op, disclosure }] }, capabilities, []);
    assert.ok((problems as Array<{ error?: string }>).some((p) => p.error === "invalid-disclosure"), field);
  }
});

test("host page and Tauri CSP: Wikidata besides IPC, and only the guest's hashed script and style inline", async () => {
  assert.equal(runtime.clientRuntimeConnectSrc(descriptor, capabilities, [], []), "connect-src https://query.wikidata.org");
  const html = await read("dist/index.html");
  const conf = JSON.parse(await read("src-tauri/tauri.conf.json")) as TauriConfLike;
  const pageCspMatch = html.match(/Content-Security-Policy" content="([^"]+)"/); assert.ok(pageCspMatch, "host page CSP"); const pageCsp = pageCspMatch[1];
  assert.equal(conf.app.security.csp, pageCsp, "tauri.conf.json carries the page policy");
  assert.equal(pageCsp.split(";").map((s) => s.trim()).find((s) => s.startsWith("connect-src")), "connect-src ipc: http://ipc.localhost https://query.wikidata.org");
  assert.match(pageCsp, /^default-src 'none'; script-src 'self' 'sha256-[^']+' 'sha256-[^']+'; style-src 'self' 'sha256-[^']+';/);
  for (const tag of html.matchAll(/<script\b[^>]*>/gi)) assert.match(tag[0], /src=/, "no inline script in the host");
});

test("the guest is one self-contained document, pinned and verified by the canonical runtime", async () => {
  const { default: host } = await import("../dist/host-data.js");
  const release = JSON.parse(await read("dist/release.json"));
  assert.deepEqual(host.descriptor, descriptor);
  assert.deepEqual(release.guest, host.artifact);
  assert.match(host.artifact.revision, /^[0-9a-f]{40}$/);
  assert.equal(host.artifact.revision, release.source_commit);
  assert.ok(host.guest.length <= 8388608);
  assert.equal((await runtime.verifyClientArtifact(new TextEncoder().encode(host.guest), host.artifact)).verified, true);
  await assert.rejects(runtime.verifyClientArtifact(new TextEncoder().encode(host.guest.replace("登記", "登録")), host.artifact), /digest mismatch/);
  const scripts = [...host.guest.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  assert.equal(scripts.length, 1);
  const html = await read("dist/index.html");
  const hash = (t: string): string => `'sha256-${createHash("sha256").update(t, "utf8").digest("base64")}'`;
  assert.ok(html.includes(hash(scripts[0][2])), "the guest script is admitted by hash");
  assert.ok(!/<link\b|<script\b[^>]*\bsrc=/i.test(host.guest), "the guest loads no file");
  assert.equal(host.foreignInfo, "https://disclosures.awai.network/network.itonami.registry/foreign-info.html");
  execFileSync(process.execPath, ["--input-type=module", "--check"], { input: scripts[0][2] });
});

test("the query sends only rounded coordinates and an offered radius", () => {
  const q = buildQuery({ lat: 0.458612345, lon: -30.745412345, radiusKm: 1 });
  assert.match(q, /Point\(-30\.745 0\.459\)/);
  assert.match(q, /wikibase:radius "1"/);
  assert.match(q, /wdt:P127/);
  assert.throws(() => buildQuery({ lat: 0, lon: 0, radiusKm: 3 }), /radius/);
  assert.throws(() => buildQuery({ lat: 91, lon: 0, radiusKm: 1 }), /coordinate/);
  const url = new URL(lookupUrl(op, q));
  assert.equal(url.origin + url.pathname, "https://query.wikidata.org/sparql");
  assert.deepEqual([...url.searchParams.keys()], ["query", "format"]);
  assert.ok(runtime.clientEndpointAllowsRequest(op.endpoint, url.href));
  url.searchParams.set("format", "xml");
  assert.ok(!runtime.clientEndpointAllowsRequest(op.endpoint, url.href), "another format is not declared");
});

test("results are grouped per place and natural persons are not named", () => {
  const b = (item: string, label: string, owner: string, ownerLabel: string, human: boolean, dist: number) => ({
    item: { value: `http://www.wikidata.org/entity/${item}` }, itemLabel: { value: label },
    owner: { value: `http://www.wikidata.org/entity/${owner}` }, ownerLabel: { value: ownerLabel },
    human: { value: String(human) }, coord: { value: "Point(-30.7454 0.4586)" }, dist: { value: String(dist) },
  });
  const out = parseResults({ results: { bindings: [
    b("Q2", "建物 B", "Q20", "会社", false, 0.6),
    b("Q1", "建物 A", "Q10", "山田太郎", true, 0.2),
    b("Q2", "建物 B", "Q21", "自治体", false, 0.6),
    b("Q2", "建物 B", "Q21", "自治体", false, 0.6),
    { item: { value: "not an entity" } },
  ] } });
  assert.deepEqual(out.map((x) => x.item), ["Q1", "Q2"]);
  assert.deepEqual(out[0].owners, [{ id: "", label: "個人", person: true }]);
  assert.ok(!JSON.stringify(out).includes("山田太郎"));
  assert.deepEqual(out[1].owners.map((o) => o.label), ["会社", "自治体"]);
  assert.equal(out[0].lat, 0.4586);
  assert.throws(() => parseResults({}), /SPARQL/);
});

// A stand-in for the trusted consent host. A script can only deny: Allow
// counts only after a trusted press, which a test cannot make.
function denyingConsentHost(): { handle: unknown; seen: boolean[] } {
  const listeners = new Map<string, (e: unknown) => void>();
  const seen: boolean[] = [];
  const node = (tag: string): Record<string, unknown> => {
    const el: { [key: string]: unknown; children: unknown[]; attributes: Record<string, unknown>; textContent: string; append: (...c: unknown[]) => number; setAttribute: (k: string, v: string) => void; addEventListener: (type: string, fn: (e: unknown) => void) => void; focus: () => void; remove: () => void; showModal: () => void; close: () => void } = {
      tag, children: [], attributes: {}, disabled: false, open: false, textContent: "", isConnected: true,
      append: (...c: unknown[]) => el.children.push(...c), setAttribute: (k: string, v: string) => { el.attributes[k] = v; },
      addEventListener: (type: string, fn: (e: unknown) => void) => listeners.set(`${tag}:${el.textContent || type}:${type}`, fn),
      focus() {}, remove() { el.isConnected = false; },
      showModal() { el.open = true; seen.push(true); queueMicrotask(() => listeners.get("button:許可しない:click")?.({})); },
      close() { el.open = false; },
    };
    return el;
  };
  const doc = { body: node("body"), createElement: node, defaultView: { performance, MouseEvent: class {} } };
  const previous = (globalThis as Record<string, unknown>).document;
  (globalThis as Record<string, unknown>).document = doc;
  try { return { handle: runtime.createClientConsentHost({ document: doc }), seen }; }
  finally { (globalThis as Record<string, unknown>).document = previous; }
}

test("denying the lookup sends no request", async () => {
  const calls: string[] = [];
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (input: unknown) => { calls.push(String(typeof input === "string" ? input : ((input as { url?: unknown }).url ?? input))); return new Response("{}"); };
  try {
    const host = denyingConsentHost();
    const broker = runtime.createClientOperationBroker({ runtime: descriptor, requestedCapabilities: capabilities, approvedOperations: [op],
      hostSupportedOperations: [[op.capability, op.service, op.operation]], consentHost: host.handle });
    const lookup = createLookup({ descriptor, invoke: (selector: unknown, payload: unknown, options?: unknown) => (broker as { invoke: (s: unknown, p: unknown, o?: unknown) => Promise<unknown> }).invoke(selector, payload, options) });
    await assert.rejects(lookup.search({ lat: 0.4586, lon: -30.7454, radiusKm: 1 }), /not approved/);
    assert.equal(host.seen.length, 1, "the dialog was shown");
    assert.deepEqual(calls, [], "no request was sent");
  } finally { globalThis.fetch = originalFetch; }
});

test("only the vendored broker issues network requests", async () => {
  for (const name of await readdir(resolve(root, "dist"))) {
    if (!name.endsWith(".js") || name === "kotoba-client-runtime.js") continue;
    const src = await read(join("dist", name));
    for (const api of [/\bfetch\s*\(/, /XMLHttpRequest/, /\bWebSocket\b/, /\bEventSource\b/, /sendBeacon/, /import\s*\(\s*["'`]https?:/, /from\s+["']https?:/, /innerHTML/]) {
      assert.ok(!api.test(src), `${name} uses ${api}`);
    }
  }
});

test("the Tauri host grants only the read-only host-info command", async () => {
  for (const name of await readdir(resolve(root, "src-tauri/capabilities"))) {
    assert.deepEqual(JSON.parse(await read(join("src-tauri/capabilities", name))).permissions, ["allow-awai-host-info"]);
  }
  const cargo = await read("src-tauri/Cargo.toml");
  assert.match(cargo, /tauri = \{ version = "=3\.0\.0-alpha\.6"/);
  assert.doesNotMatch(cargo, /tauri-plugin-(http|fs|shell)/);
});

test("release manifest pins every shipped file, the runtime and realty.facts", async () => {
  const release = JSON.parse(await read("dist/release.json"));
  for (const name of await readdir(resolve(root, "dist"))) if (name !== "release.json") assert.ok(release.files[name], `${name} is not pinned`);
  const pins = JSON.parse(await read("vendor/PINS.json"));
  for (const [name, digest] of Object.entries(pins.files)) {
    assert.equal(createHash("sha256").update(await readFile(resolve(root, "vendor", name))).digest("hex"), digest);
  }
  assert.equal(release.facts.sha256, createHash("sha256").update(await readFile(resolve(root, "../src/realty/facts.cljk"))).digest("hex"));
});

test("only the approximate place is sent: about 100 m (3 decimals) for every offered radius", () => {
  for (const r of RADII_KM) assert.equal(decimalsFor(r), 3, `radius ${r} km`);
  // A radius under 100 m would need a finer grid, but only as fine as the radius.
  assert.equal(decimalsFor(0.05), 4);
  assert.equal(decimalsFor(0.005), 5);
  assert.equal(roundCoordinate(0.4586, 90), 0.459);
  assert.equal(roundCoordinate(-0.0004, 90), 0);
  assert.equal(roundCoordinate(-30.7454999, 180), -30.745);
  assert.throws(() => roundCoordinate(Number.NaN, 90), /coordinate/);
  // Whatever the input precision, the query carries at most 3 decimals per coordinate.
  for (const [lat, lon] of [[0.458612345, -30.745412345], [-0.8567844, -31.213108], [0.00049, -0.00051], [89.9999999, -179.9999999]] as Array<[number, number]>) {
    for (const radiusKm of RADII_KM) {
      const q = buildQuery({ lat, lon, radiusKm });
      const pointMatch = /Point\((-?[\d.]+) (-?[\d.]+)\)/.exec(q); assert.ok(pointMatch, q); const x = pointMatch[1]; const y = pointMatch[2];
      for (const v of [x, y]) assert.ok(!v.includes(".") || v.split(".")[1].length <= 3, `${v} in ${q}`);
      assert.ok(Math.abs(Number(y) - lat) <= 0.0005 + 1e-12 && Math.abs(Number(x) - lon) <= 0.0005 + 1e-12);
    }
  }
  // Two homes about 30 m apart send the same place.
  assert.equal(buildQuery({ lat: 0.45861, lon: -30.74541, radiusKm: 0.5 }), buildQuery({ lat: 0.45880, lon: -30.74520, radiusKm: 0.5 }));
});
