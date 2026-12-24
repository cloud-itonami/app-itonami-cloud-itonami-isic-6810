// Release gate (Decision 2026-11-22). Both must hold before a release (this app has no web deploy; run it
// before publishing a Tauri build):
// 1. every disclosure page a declared operation names answers 200 (foreign-info-url, without #);
// 2. no feature that worked before the restricted-wasm-v1 move is still off (disabled-features.json).
// deployAllowed() returns every reason; run as a script it exits non-zero when one is left.
import { readFile } from 'node:fs/promises';

interface DisabledFeature { id: string; label: string; reason: string; [key: string]: unknown }
interface DescriptorLike { operations: Array<{ disclosure?: { 'foreign-info-url'?: string }; [key: string]: unknown }> }
type FetchImpl = (url: string, init?: { redirect?: string; signal?: AbortSignal }) => Promise<{ status: number }>;

const descriptor = JSON.parse(await readFile(new URL('../src/descriptor.json', import.meta.url), 'utf8')) as DescriptorLike;

export async function disabledFeatures(file: URL = new URL('../disabled-features.json', import.meta.url)): Promise<DisabledFeature[]> {
  const data = JSON.parse(await readFile(file, 'utf8'));
  if (data.schema !== 'itonami.disabled-features.v1' || !Array.isArray(data.features)) throw new Error('disabled-features.json: unexpected shape');
  for (const f of data.features as DisabledFeature[]) if (typeof f.id !== 'string' || typeof f.label !== 'string' || typeof f.reason !== 'string') throw new Error('disabled-features.json: each feature needs id, label and reason');
  return data.features as DisabledFeature[];
}

export function disclosurePages(d: DescriptorLike = descriptor): string[] {
  return [...new Set(d.operations.map((op) => op.disclosure?.['foreign-info-url']).filter((u): u is string => Boolean(u))
    .map((url) => { const u = new URL(url); u.hash = ''; return u.href; }))];
}

export async function deployAllowed({ fetchImpl = globalThis.fetch as FetchImpl, features, pages = disclosurePages() }: { fetchImpl?: FetchImpl; features?: DisabledFeature[]; pages?: string[] } = {}): Promise<{ ok: boolean; reasons: string[] }> {
  const reasons: string[] = [];
  for (const page of pages) {
    try {
      const response = await fetchImpl(page, { redirect: 'error', signal: AbortSignal.timeout(20_000) });
      if (response.status !== 200) reasons.push(`disclosure page ${page}: HTTP ${response.status}`);
    } catch (error) { reasons.push(`disclosure page ${page}: ${error instanceof Error ? error.message : String(error)}`); }
  }
  for (const f of features ?? await disabledFeatures()) reasons.push(`feature still off: ${f.id} (${f.label}): ${f.reason}`);
  return { ok: reasons.length === 0, reasons };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { ok, reasons } = await deployAllowed();
  if (!ok) { console.error('Do not deploy:\n' + reasons.map((r) => `- ${r}`).join('\n')); process.exitCode = 1; }
  else console.log('Deploy gate passes: disclosure pages answer 200 and no feature is off.');
}
