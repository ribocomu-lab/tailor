import type { Attributes } from "./attributes.ts";
import type { Lines } from "./hem.ts";
import pictures from "./pictures.json";

export type PictureId = keyof typeof pictures;
export const PICTURES = pictures as Record<PictureId, { w: number; h: number; title: string; author: string; license: string; source: string }>;

export type Garment = {
  id: string;
  name: string;
  /** A cut-out from the library, or an uploaded photo as a data URL. */
  picture?: PictureId;
  photo?: string;
  attrs: Attributes;
  lines?: Lines;
  totalCm?: number;
  /** Set once Claude has read the photo, so it is not sent again. */
  read?: boolean;
  sample: boolean;
};

/** x, y and w are percentages of the collage width and height. */
export type Piece = { picture: PictureId; x: number; y: number; w: number; r?: number; cut?: number };
export type Look = { id: string; name: string; pieces?: Piece[]; photo?: string; attrs: Attributes; read?: boolean; sample: boolean };

export const SLACKS_LINES: Lines = { waist: 0.05, crotch: 0.31, hem: 0.985 };
export const SAMPLE_KNEE_CM = 57;

export const CLOSET: Garment[] = [
  { id: "slacks", name: "검정 와이드 슬랙스", picture: "slacks", sample: true, totalCm: 100, lines: SLACKS_LINES,
    attrs: { category: "pants", length: "ankle", width: "relaxed", color: "black", material: "slacks" } },
  { id: "jeans", name: "연청 데님 팬츠", picture: "jeans", sample: true, totalCm: 98, lines: { waist: 0.005, crotch: 0.31, hem: 0.99 },
    attrs: { category: "pants", length: "ankle", width: "regular", color: "blue", material: "denim" } },
  { id: "white-shirt", name: "리본 블라우스", picture: "white-shirt", sample: true,
    attrs: { category: "top", length: "hip", width: "regular", color: "white", material: "cotton" } },
  { id: "argyle", name: "아가일 가디건", picture: "argyle-cardigan", sample: true,
    attrs: { category: "top", length: "hip", width: "relaxed", color: "gray", material: "knit" } },
  { id: "navy", name: "남색 숄카라 가디건", picture: "navy-cardigan", sample: true,
    attrs: { category: "top", length: "hip", width: "relaxed", color: "navy", material: "knit" } },
  { id: "tee", name: "흰 티셔츠", picture: "white-tee", sample: true,
    attrs: { category: "top", length: "hip", width: "regular", color: "white", material: "cotton" } },
  { id: "blazer", name: "핑크 트위드 재킷", picture: "blazer", sample: true,
    attrs: { category: "outer", length: "waist", width: "regular", color: "pink", material: "wool" } },
  { id: "suit", name: "남색 금단추 재킷", picture: "suit-jacket", sample: true,
    attrs: { category: "outer", length: "hip", width: "regular", color: "navy", material: "wool" } },
];

export const LOOKS: Look[] = [
  { id: "bermuda", name: "버뮤다팬츠와 가디건", sample: true,
    attrs: { category: "pants", length: "below_knee", width: "relaxed", color: "black", material: "slacks" },
    pieces: [
      { picture: "slacks", x: 27, y: 40, w: 44, cut: 0.63 },
      { picture: "navy-cardigan", x: 17, y: 4, w: 64 },
      { picture: "cream-bag", x: 76, y: 47, w: 19, r: 6 },
      { picture: "mary-janes", x: 33, y: 85, w: 34 },
    ] },
  { id: "preppy", name: "줄무늬 가디건과 타이", sample: true,
    attrs: { category: "top", length: "hip", width: "relaxed", color: "gray", material: "knit" },
    pieces: [
      { picture: "stripe-cardigan", x: 20, y: 5, w: 58 },
      { picture: "tie", x: 4, y: 66, w: 42, r: -8 },
      { picture: "brogues", x: 50, y: 78, w: 42 },
    ] },
  { id: "jacket", name: "금단추 재킷과 데님", sample: true,
    attrs: { category: "pants", length: "calf", width: "regular", color: "blue", material: "denim" },
    pieces: [
      { picture: "jeans", x: 30, y: 45, w: 36, cut: 0.82 },
      { picture: "suit-jacket", x: 24, y: 2, w: 50 },
      { picture: "mary-janes-black", x: 70, y: 76, w: 24, r: 8 },
    ] },
];

export const REPAIRS = [
  { id: "washswat", name: "세탁특공대", region: "서울·경기·충청 일부",
    price: "바지 기장 6,000원, 청바지·와이드 10,000원", how: "앱에서 주문하고 요청란에 붙여 넣기",
    url: "https://getwashswat.imweb.me/price_repair", verifiedAt: "2026-12-20" },
  { id: "laundrygo", name: "런드리고", region: "앱에서 확인", price: "앱에서 확인", how: "앱에서 주문하고 요청란에 붙여 넣기",
    url: "https://www.laundrygo.com/", verifiedAt: "2026-12-20" },
];
