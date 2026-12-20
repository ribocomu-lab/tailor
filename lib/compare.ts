import { ATTR_KEYS, isBottom, labelOf, optionsFor, type AttrKey, type Attributes } from "./attributes.ts";

export type Verdict = "same" | "close" | "different" | "unknown";
export type Action = { label: string; href: string };
export type Row = {
  key: AttrKey;
  want: string;
  have: string;
  verdict: Verdict;
  /** Positive when the garment is longer or wider than the look. */
  delta: number;
  note?: string;
  action?: Action;
};

function rank(key: AttrKey, value: string, a: Attributes) {
  return optionsFor(key, a.category).findIndex((o) => o.value === value);
}

export function compare(look: Attributes, garment: Attributes, picked: AttrKey[]): Row[] {
  return ATTR_KEYS.filter((k) => picked.includes(k)).map((key) => {
    const row: Row = {
      key,
      want: labelOf(key, look[key], look.category),
      have: labelOf(key, garment[key], garment.category),
      verdict: "same",
      delta: 0,
    };
    if (look[key] === "unknown" || garment[key] === "unknown") return { ...row, verdict: "unknown" };
    if (look[key] === garment[key]) return row;

    if (key === "color" || key === "material") {
      return { ...row, verdict: "different", note: "수선으로 바꾸기 어려운 부분이에요." };
    }
    row.delta = rank(key, garment[key], garment) - rank(key, look[key], look);
    row.verdict = Math.abs(row.delta) === 1 ? "close" : "different";

    if (key === "length") {
      if (row.delta > 0) {
        if (garment.category === "pants") row.action = { label: "기장 리폼 알아보기", href: "/reform" };
        else row.note = "수선처에서 기장을 줄일 수 있는지 확인해 보세요.";
      } else if (isBottom(garment.category)) {
        row.action = { label: "늘릴 수 있는지 확인하기", href: "/guide/pants-lengthen" };
      } else row.note = "길이를 늘리는 수선은 어려운 경우가 많아요.";
    } else if (row.delta > 0) {
      row.action = { label: "폭 줄이는 방법 보기", href: "/guide/pants-width" };
    } else {
      row.note = "폭을 늘리는 수선은 어려운 경우가 많아요.";
    }
    return row;
  });
}

export function headline(rows: Row[]): string {
  const names: Record<AttrKey, string> = { length: "기장", width: "폭", color: "색", material: "소재" };
  const off = rows.filter((r) => r.verdict === "different" || (r.verdict === "close" && r.key === "length"));
  if (rows.length > 0 && rows.every((r) => r.verdict === "unknown")) return "사진만으로는 알기 어려워요";
  if (off.length === 0) return "그대로 입어도 충분해요";
  if (off.length === rows.length) return "닮은 점이 많지 않아요";
  return `${off.map((r) => names[r.key]).join(", ")}만 다르고 나머지는 비슷해요`;
}
