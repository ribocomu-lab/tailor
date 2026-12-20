export type Category = "pants" | "skirt" | "top" | "outer";
export type AttrKey = "length" | "width" | "color" | "material";
export type Attributes = { category: Category } & Record<AttrKey, string>;

type Option = { value: string; label: string };

export const CATEGORIES: { value: Category; label: string }[] = [
  { value: "pants", label: "바지" },
  { value: "skirt", label: "치마" },
  { value: "top", label: "상의" },
  { value: "outer", label: "아우터" },
];

const UNKNOWN: Option = { value: "unknown", label: "잘 모르겠어요" };
const BOTTOM_LENGTH: Option[] = [
  { value: "above_knee", label: "무릎 위" },
  { value: "knee", label: "무릎" },
  { value: "below_knee", label: "무릎 아래" },
  { value: "calf", label: "종아리" },
  { value: "ankle", label: "발목" },
  { value: "floor", label: "바닥" },
  UNKNOWN,
];
const TOP_LENGTH: Option[] = [
  { value: "crop", label: "허리 위" },
  { value: "waist", label: "허리" },
  { value: "hip", label: "골반" },
  { value: "thigh", label: "허벅지" },
  UNKNOWN,
];
const WIDTH: Option[] = [
  { value: "slim", label: "붙음" },
  { value: "regular", label: "보통" },
  { value: "relaxed", label: "넉넉함" },
  { value: "wide", label: "아주 넉넉함" },
  UNKNOWN,
];
const COLOR: Option[] = [
  { value: "black", label: "검정" },
  { value: "white", label: "흰색" },
  { value: "gray", label: "회색" },
  { value: "navy", label: "남색" },
  { value: "blue", label: "파랑" },
  { value: "beige", label: "베이지" },
  { value: "brown", label: "갈색" },
  { value: "red", label: "빨강" },
  { value: "pink", label: "분홍" },
  { value: "green", label: "초록" },
  { value: "yellow", label: "노랑" },
  { value: "purple", label: "보라" },
  { value: "check", label: "체크" },
  UNKNOWN,
];
const MATERIAL: Option[] = [
  { value: "slacks", label: "슬랙스 원단" },
  { value: "denim", label: "데님" },
  { value: "cotton", label: "면" },
  { value: "knit", label: "니트" },
  { value: "wool", label: "모직" },
  UNKNOWN,
];

export const ATTR_LABEL: Record<AttrKey, string> = {
  length: "길이",
  width: "폭",
  color: "색",
  material: "소재",
};
export const ATTR_KEYS: AttrKey[] = ["length", "width", "color", "material"];

export const isBottom = (c: Category) => c === "pants" || c === "skirt";

export function optionsFor(key: AttrKey, category: Category): Option[] {
  if (key === "length") return isBottom(category) ? BOTTOM_LENGTH : TOP_LENGTH;
  if (key === "width") return WIDTH;
  if (key === "color") return COLOR;
  return MATERIAL;
}
export function labelOf(key: AttrKey, value: string, category: Category) {
  return optionsFor(key, category).find((o) => o.value === value)?.label ?? "알 수 없음";
}
export function defaultsFor(category: Category): Attributes {
  return {
    category,
    length: isBottom(category) ? "ankle" : "hip",
    width: "regular",
    color: "black",
    material: "unknown",
  };
}

/** Adds 을 or 를 depending on whether the last Hangul syllable has a final consonant. */
export function withObject(word: string) {
  const c = word.charCodeAt(word.length - 1) - 0xac00;
  return word + (c >= 0 && c < 11172 && c % 28 === 0 ? "를" : "을");
}
