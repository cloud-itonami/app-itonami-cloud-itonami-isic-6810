# OSDK definitions (dual-maintenance mode)

Generated Palantir OSDK definitions for this repository's EDN data
(Kanji #655, Phase 2 / Wave 1, Yataverse item 880).

**The `.edn` files remain canonical.** The `.mts` files mirror them and are
checked against them by `osdk/parity.mts`. Until cutover, edit the `.edn` and
regenerate; never hand-edit the generated `.mts`. (The generated file headers
say ".mts is canonical"; that is the generator's cutover wording, not the
current mode.)

`osdk/` is hosted tooling. No build, test or runtime path reads it, the CI job
is not a required check, and it grants no runtime authority. The root
`package.json` exists only for the two `osdk:*` scripts; `app/` keeps its own
`package.json`.

| Path | What |
|---|---|
| `ontology.mts` | `@osdk/maker` ontology: `EdnArtifactIndex` + 26 inferred object types, 26 links, create/modify actions |
| `ontology.json` | Compiled `@osdk/maker` ontology IR (checked for byte-for-byte determinism) |
| `generate-sdk.mts` | Deterministic `@osdk/maker@0.94.0` + `@osdk/generator@2.95.0` SDK & manifest generator/verifier |
| `sdk/**` | Generated Palantir Foundry TypeScript SDK (`@osdk/generator@2.95.0`) |
| `sdk-manifest.json` | Deterministic manifest with exact `ontologySha256` and `sdkTreeSha256` |
| `conformance.test.mts` | Generated SDK determinism/export checks and typed `@osdk/client@2.95.0` `VALIDATE_ONLY -> VALIDATE_AND_EXECUTE` conformance suite |
| `data/*.osdk.mts` | one typed data module per mirrored EDN data file (13), with `CANONICAL_EDN_FORMS` |
| `index.mts` | barrel with package metadata and module list |
| `parity.mts` | lossless EDN ↔ `.osdk.mts` parity gate, including the deferral rules and a public-repo content guard |
| `tools/edn-parser.mts` | EDN parser vendored unchanged from the generator |

## Commands

```sh
pnpm run hygiene                    # asserts 0 .sh, 0 .mjs, 0 forbidden lockfiles, pnpm-lock.yaml present
pnpm osdk:parity                    # no install needed (Node >= 22.18); exits 1 on any drift
pnpm install --frozen-lockfile      # installs @osdk/maker 0.94.0 + @osdk/generator 2.95.0 + @osdk/client 2.95.0
pnpm osdk:compile                   # compiles ontology.mts to osdk/ontology.json
pnpm run osdk:generate              # regenerates ontology.json, sdk/**, sdk-manifest.json and compiles sdk/dist
pnpm run osdk:check                 # proves isolated determinism and byte-for-byte match against checked-in artifacts
pnpm run check                      # full gate: hygiene, parity, compile, osdk:check, typecheck, test, test:app, verify:apk:test
```

CI runs both in `.github/workflows/osdk-parity.yml`.

`node --test osdk/kyosai-s0.test.mts` checks the Japan S0 pack with synthetic
proposal facts. The checker consumes prospective totals, including the proposed
change. Every change to the five approved operating rules requires Decision and
Legal review. The checker performs no enrollment, data sharing, or payments.

`osdk:parity` covers the git-tracked `.edn` files only. It skips toolchain
configs (`deps.edn`, `nbb.edn`, `bb.edn`, `cljk-origin.edn`, ...), sensitive
files (such as `secrets.edn`) and GFTD/MITHRIL paths, and fails on: canonical
EDN mismatch, source sha256 drift (the `.edn` changed without regenerating),
unmapped keys, tagged-literal count mismatch, malformed seed records, a data
`.edn` with no module that no deferral rule covers, a module for a deferred
file, an unparseable `.edn` that is not a listed invalid fixture, a listed
invalid fixture that now parses, an orphan module, or a module whose text
contains a host-local absolute path or a GFTD/MITHRIL reference.

## Deferred files

The deferral rules are the `DEFERRAL` constant in `parity.mts`, the same
contract as cloud-itonami/app-itonami-global-energy-datoms#18,
cloud-itonami/app-itonami-itonami-registry#142, cloud-itonami/itonami-agent#33
and cloud-itonami/app-itonami-dougaka#21: a file above 2 MiB (the generator's
inline ceiling) gets no module and no compact `.rows.jsonl`; the gate still
parses it and reports `DEFER`.

No tracked EDN data file here is above 2 MiB, and no
file needs a path rule: no tracked EDN data file names a host-local absolute
path or a GFTD/MITHRIL repository. `DEFERRAL.pathGlobs` is empty, so nothing
is deferred.

## Invalid test fixtures

`INVALID_TEST_FIXTURES` in `parity.mts` is empty: every tracked EDN data file
parses.

## Provenance

Generated from `origin/main` at `4f07844` with the EDN-to-OSDK generator
(Kanji #655), run unmodified with repo-relative source paths,
`maxFileBytes = 2 MiB` and the default inline output (no `--compact`):

| File | sha256 |
|---|---|
| `generator.mts` | `00e342a75345da024858c794280aba19e26fd8bfbfe10f4bab62debc566872fb` |
| `edn-parser.mts` (vendored as `tools/edn-parser.mts`) | `d85210019e88110cdb3724321a133de841497060f2e2db00bbbd1c0ee3203c39` |
| `parity.mts` (generator side) | `adea4eacd6f3645301dc08132d5b2eb078302321af2c53dbfc348b8ee8ec28a2` |
| `exclusions.mts` | `9c9b29340f19d196d2af26734a22fe683ef828234a2389f61711a8cd0728757c` |
| `scan.mts` | `0c4ec6fd74f9df436ca2b03db7aac99144076fbef414fdad22de6763ca4a1fb4` |

At the pilot baseline, `pnpm osdk:compile` output was byte-identical to the
generator's own maker compile (`ontology.json` sha256 `89656a48…93fd0b`).
