import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { describe, test } from "node:test";
import { fileURLToPath } from "node:url";

const SCRIPTS_DIR = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(SCRIPTS_DIR, "..");
const THIS_REL = "scripts/awai-4144-design-tokens.test.mts";
const GUARD_MARKER = "// awai-4144-prohibition-guard";
const RETIRED_DDS_RE = /jp-go-dds|jp_go_dds|jp-go-digital-design-system|dds\.lock|dds\.css|dads-|dds-ext-|jpGoDigitalDesignSystem/; // awai-4144-prohibition-guard

const LIGHT_TOKENS = [
  "--paper: #f6f3ec",
  "--surface: #fffdf7",
  "--ink: #172c29",
  "--muted: #415e57",
  "--action: #00655b",
  "--action-hover: #005047",
  "--on-action: #fffdf7",
  "--focus: #8e381e",
  "--line: #71867e",
  "--radius: .875rem",
] as const;

const DARK_TOKENS = [
  "--paper: #101918",
  "--surface: #1b2926",
  "--ink: #f0f5ee",
  "--muted: #b4c8bf",
  "--action: #8ee0c5",
  "--action-hover: #a9eedd",
  "--on-action: #0d241d",
  "--focus: #ffac84",
  "--line: #899e94",
] as const;

const TOKEN_SURFACES = [
  "src/realty/render_html.cljk",
  "docs/samples/operator-console.html",
  "docs/index.html",
] as const;

function readRepoFile(rel: string): string {
  return readFileSync(join(REPO_ROOT, rel), "utf8");
}

function listTrackedNonMdFiles(): string[] {
  const raw = execFileSync("git", ["-C", REPO_ROOT, "ls-files", "-z"], {
    encoding: "utf8",
  });
  return raw
    .split("\0")
    .filter((rel) => rel.length > 0 && !rel.endsWith(".md"))
    .sort();
}

describe("AWAI-4144 standalone design tokens and retired DDS prohibition guard", () => {
  test("zero retired DDS references across tracked non-md files outside explicit guard line", () => {
    const tracked = listTrackedNonMdFiles();
    const hits: string[] = [];

    for (const rel of tracked) {
      let text: string;
      try {
        text = readRepoFile(rel);
      } catch {
        continue;
      }
      if (text.includes("\0")) {
        continue;
      }
      const lines = text.split(/\r?\n/);
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (rel === THIS_REL && line.includes(GUARD_MARKER)) {
          continue;
        }
        if (RETIRED_DDS_RE.test(line)) {
          hits.push(`${rel}:${i + 1}: ${line.trim().slice(0, 120)}`);
        }
      }
    }

    assert.deepEqual(hits, [], `Unexpected retired DDS hits:\n${hits.join("\n")}`);

    for (const rel of ["deps.edn", ...TOKEN_SURFACES]) {
      assert.equal(RETIRED_DDS_RE.test(readRepoFile(rel)), false, `${rel} must not match retired DDS pattern`);
    }
  });

  test("render_html.cljk, operator-console.html, and docs/index.html expose canonical light/dark tokens and WCAG 2.2 AA rules", () => {
    for (const rel of TOKEN_SURFACES) {
      const content = readRepoFile(rel);
      const css = rel.endsWith(".cljk") ? content.replaceAll('\\"', '"') : content;

      for (const token of LIGHT_TOKENS) {
        assert.ok(css.includes(token), `${rel} missing light token ${token}`);
      }
      for (const token of DARK_TOKENS) {
        assert.ok(css.includes(token), `${rel} missing dark token ${token}`);
      }

      assert.ok(
        css.includes(':root[data-theme="dark"]'),
        `${rel} missing explicit dark theme selector`,
      );
      assert.ok(
        css.includes("@media (prefers-color-scheme: dark)"),
        `${rel} missing prefers-color-scheme: dark media rule`,
      );
      assert.ok(css.includes("min-height: 44px"), `${rel} missing 44px min-height tap target`);
      assert.ok(css.includes("min-width: 44px"), `${rel} missing 44px min-width tap target`);
      assert.ok(
        css.includes("outline: 3px solid var(--focus)"),
        `${rel} missing 3px :focus-visible outline`,
      );
      assert.ok(
        css.includes("@media (prefers-reduced-motion: reduce)"),
        `${rel} missing prefers-reduced-motion: reduce rule`,
      );
      assert.ok(
        css.includes("@media (forced-colors: active)"),
        `${rel} missing forced-colors: active rule`,
      );
    }
  });

  test("deps.edn :render-html alias has no extra-deps and rendered HTML pages keep required landmarks", () => {
    const deps = readRepoFile("deps.edn");
    assert.match(deps, /:render-html\s+\{:main-opts\s+\["-m"\s+"realty\.render-html"\]\}/);
    assert.doesNotMatch(deps, /:render-html\s+\{[^}]*:extra-deps/);

    const consoleHtml = readRepoFile("docs/samples/operator-console.html");
    assert.match(consoleHtml, /^<!DOCTYPE html>/);
    assert.match(consoleHtml, /<html lang="en">/);
    assert.ok(consoleHtml.includes("realty.render-html"));
    assert.ok(consoleHtml.includes("<tbody>"));
    assert.ok(consoleHtml.includes('id="main"'));
    assert.ok(consoleHtml.includes("skip-link"));
    assert.ok(consoleHtml.split(/\r?\n/).length > 30);
    for (const marker of [
      "listing-1",
      "listing-2",
      "listing-3",
      "no-spec-basis",
      "incomplete-documents",
      "sanctions-hit",
    ]) {
      assert.ok(consoleHtml.includes(marker), `operator-console.html missing ${marker}`);
    }

    const indexHtml = readRepoFile("docs/index.html");
    assert.match(indexHtml, /^<!DOCTYPE html>/);
    assert.match(indexHtml, /<html lang="en">/);
    assert.ok(indexHtml.includes('<main id="main">'));
    assert.ok(indexHtml.includes("skip-link"));
  });
});
