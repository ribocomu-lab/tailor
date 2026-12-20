import { jpegSize, toFound, toLines } from "./analysis.ts";
import { withObject } from "./attributes.ts";
import test from "node:test";
import assert from "node:assert/strict";
import { compare, headline } from "./compare.ts";
import { clampCut, cmToCut, cutToCm, requestText } from "./hem.ts";
import { recommend, type Amount, type Kind } from "./recycle.ts";
import type { Attributes } from "./attributes.ts";

const look: Attributes = { category: "pants", length: "below_knee", width: "relaxed", color: "black", material: "slacks" };
const slacks: Attributes = { ...look, length: "ankle" };

test("only the length differs, and it leads to the reform page", () => {
  const rows = compare(look, slacks, ["length", "width", "color"]);
  assert.deepEqual(rows.map((r) => r.verdict), ["different", "same", "same"]);
  assert.equal(rows[0].action?.href, "/reform");
  assert.equal(headline(rows), "기장만 다르고 나머지는 비슷해요");
});
test("a matching garment is not pushed towards alteration", () => {
  const rows = compare(look, look, ["length", "width"]);
  assert.ok(rows.every((r) => !r.action));
  assert.equal(headline(rows), "그대로 입어도 충분해요");
});
test("unknown is neither a match nor a difference", () => {
  assert.equal(compare(look, { ...slacks, material: "unknown" }, ["material"])[0].verdict, "unknown");
});
test("cm and cut round-trip and stay inside the trousers", () => {
  const l = { waist: 0.05, crotch: 0.35, hem: 0.95 };
  assert.ok(Math.abs(cutToCm(cmToCut(62, l, 100), l, 100) - 62) < 1e-9);
  assert.equal(clampCut(2, l), l.hem);
  assert.ok(clampCut(0, l) > l.crotch);
});
test("request text omits numbers the user never gave", () => {
  assert.doesNotMatch(requestText({ name: "바지", keepWidth: true, ratio: 0.3 }), /\dcm/);
  assert.match(requestText({ name: "바지", keepWidth: true, ratio: 0.38, totalCm: 100, targetCm: 62, position: "무릎 아래" }), /100cm에서 62cm/);
});
test("damaged clothes are never sent to a donation centre", () => {
  for (const kind of ["clothes", "underwear", "uniform"] as Kind[])
    for (const amount of ["few", "box", "boxes"] as Amount[]) {
      const r = recommend({ kind, amount, condition: "damaged" });
      assert.equal(r.places.length, 0);
      assert.equal(r.showOffice, true);
    }
});

test("object particle follows the final consonant", () => {
  assert.equal(withObject("바지"), "바지를");
  assert.equal(withObject("검정 와이드 슬랙스"), "검정 와이드 슬랙스를");
  assert.equal(withObject("아가일 가디건"), "아가일 가디건을");
});

test("photo readings become attributes and hem lines", () => {
  const g = { category: "pants" as const, length: "ankle", width: "wide", color: "black", material: "slacks", hem_lines: { waist_y: 100, crotch_y: 400, hem_y: 950 } };
  const [pants] = toFound({ problem: "none", garments: [g] }, 1000);
  assert.deepEqual(pants.lines, { waist: 0.1, crotch: 0.4, hem: 0.95 });
  const [top] = toFound({ problem: "none", garments: [{ ...g, category: "top" }] }, 1000);
  assert.equal(top.attrs.length, "unknown", "a trouser length is not valid for a top");
  assert.equal(top.lines, undefined);
  assert.equal(toLines({ waist_y: 900, crotch_y: 400, hem_y: 100 }, 1000), undefined);
});
test("jpeg size is read from the header", () => {
  const b = [0xff, 0xd8, 0xff, 0xe0, 0, 4, 0, 0, 0xff, 0xc0, 0, 17, 8, 4, 176, 3, 132, 3, 0, 0, 0];
  assert.deepEqual(jpegSize(new Uint8Array(b)), { width: 900, height: 1200 });
  assert.equal(jpegSize(new Uint8Array([1, 2, 3])), null);
});
