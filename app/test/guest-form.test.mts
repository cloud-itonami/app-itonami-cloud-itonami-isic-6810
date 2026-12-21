// The shared form helper (KOTOBA-159 B5): itonami-lib src/form.js (v0.1.2, eb5fbdff), byte for byte,
// and the build guard checkNoSubmit. A minimal stand-in DOM is enough for bindForm.
import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { bindForm, formValues, isSingleLineInput } from "../src/guest-form.js";
import { checkNoSubmit } from "../scripts/check-no-submit.mts";

const LIB_FORM_SHA256 = "62c89151d91b6891bf48417e8743adda4124bb72f049f735ee42cb0911165a0e";
const S = "sub" + "mit"; // built from parts so this file is not itself a hit

interface ElLike { [key: string]: unknown; getAttribute: (k: string) => string | null; setAttribute: (k: string, v: string) => void; closest: (sel: string) => unknown }
function el(tagName: string, props: { attrs?: Record<string, string>; [key: string]: unknown } = {}): ElLike {
  const attrs = new Map(Object.entries(props.attrs ?? {}));
  const node: ElLike & Record<string, unknown> = { tagName: tagName.toUpperCase(), disabled: false, ...props,
    getAttribute: (k: string) => (attrs.has(k) ? attrs.get(k) ?? null : null), setAttribute: (k: string, v: string) => { attrs.set(k, String(v)); if (k === "type") (node as Record<string, unknown>).type = String(v); },
    closest: (sel: string) => (sel === "[data-submit]" && attrs.has("data-submit") ? node : null) } as unknown as ElLike;
  if (attrs.has("type")) node.type = attrs.get("type");
  return node;
}
function fakeForm(controls: ElLike[], { valid = true }: { valid?: boolean } = {}): Record<string, unknown> & { fire: (type: string, event?: Record<string, unknown>) => Record<string, unknown>; listeners: Map<string, (e: Record<string, unknown>) => void> } {
  const listeners = new Map<string, (e: Record<string, unknown>) => void>();
  const form = {
    elements: controls, querySelectorAll: () => controls.filter((c: ElLike) => ["BUTTON", "INPUT"].includes(String(c.tagName))),
    contains: (n: ElLike) => controls.includes(n), reportValidity: () => valid,
    addEventListener: (t: string, f: (e: Record<string, unknown>) => void) => listeners.set(t, f), removeEventListener: (t: string) => listeners.delete(t),
    fire(type: string, event: Record<string, unknown> = {}) { const e: Record<string, unknown> = { defaultPrevented: false, preventDefault() { e.defaultPrevented = true; }, ...event }; listeners.get(type)?.(e); return e; },
    listeners,
  };
  return form;
}

test("submit controls become type=button data-submit; the click and Enter run the same handler", () => {
  const send = el("button", { attrs: { type: S } });
  const untyped = el("button");
  const other = el("button", { attrs: { type: "button" } });
  const field = el("input", { attrs: { type: "text" }, name: "cid", value: "bafk" });
  const area = el("textarea", { name: "note", value: "x" });
  const form = fakeForm([send, untyped, other, field, area]);
  const calls: Array<[Record<string, unknown>, boolean]> = [];
  bindForm(form, (values: Record<string, unknown>, f: unknown) => calls.push([values, f === form]));
  for (const b of [send, untyped]) { assert.equal(b.getAttribute("type"), "button"); assert.equal(b.getAttribute("data-submit"), ""); }
  assert.equal(other.getAttribute("data-submit"), null);
  assert.ok(form.fire("click", { target: send }).defaultPrevented);
  assert.ok(form.fire("keydown", { key: "Enter", target: field }).defaultPrevented);
  assert.deepEqual(calls, [[{ cid: "bafk", note: "x" }, true], [{ cid: "bafk", note: "x" }, true]]);
  form.fire("click", { target: other });
  form.fire("keydown", { key: "Enter", target: area });
  form.fire("keydown", { key: "Enter", target: field, isComposing: true });
  form.fire("keydown", { key: "Enter", target: field, keyCode: 229 });
  assert.equal(calls.length, 2);
});

test("validation must pass; unbind removes the listeners; no submit listener is added", () => {
  const send = el("button", { attrs: { type: S } });
  const form = fakeForm([send], { valid: false });
  let called = 0;
  const unbind = bindForm(form, () => { called += 1; });
  form.fire("click", { target: send });
  assert.equal(called, 0);
  assert.ok(!form.listeners.has(S));
  unbind();
  assert.equal(form.listeners.size, 0);
});

test("formValues: strings, a lone checkbox as boolean, repeated names as arrays, radio or null; no buttons or files", () => {
  const form = fakeForm([
    el("input", { attrs: { type: "text" }, name: "a", value: "1" }),
    el("input", { attrs: { type: "checkbox" }, name: "one", checked: true, value: "on" }),
    el("input", { attrs: { type: "checkbox" }, name: "many", checked: true, value: "x" }),
    el("input", { attrs: { type: "checkbox" }, name: "many", checked: false, value: "y" }),
    el("input", { attrs: { type: "radio" }, name: "r", checked: false, value: "p" }),
    el("input", { attrs: { type: "file" }, name: "f" }),
    el("button", { attrs: { type: "button" }, name: "b", value: "v" }),
    el("input", { attrs: { type: "text" }, name: "off", value: "z", disabled: true }),
  ]);
  // itonami-lib v0.1.2: a name used by two or more controls is always an array, even with one checked.
  assert.deepEqual(formValues(form), { a: "1", one: true, many: ["x"], r: null });
  assert.ok(isSingleLineInput(el("input", { attrs: { type: "search" } })));
  assert.ok(!isSingleLineInput(el("textarea")));
});

test("checkNoSubmit refuses guest code or markup that relies on a submit event", () => {
  for (const bad of [`form.addEventListener("${S}", go)`, `<form on${S}="go()">`, `form.request${S[0].toUpperCase()}${S.slice(1)}()`,
    `form.${S}()`, `<button type="${S}">Send</button>`, `<input type='${S}' value="Send">`]) {
    assert.throws(() => checkNoSubmit(bad, "fixture"), /never fires in the restricted-wasm-v1 sandbox/, bad);
  }
  checkNoSubmit(`<button type="button" data-${S}>Send</button> bindForm(form, onSubmit)`, "fixture");
});

test("the helper is itonami-lib's src/form.js, byte for byte", async () => {
  assert.equal(createHash("sha256").update(await readFile(new URL("../src/guest-form.js", import.meta.url))).digest("hex"), LIB_FORM_SHA256);
});
