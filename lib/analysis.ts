import { z } from "zod";
import { ATTR_KEYS, optionsFor, type AttrKey, type Attributes, type Category } from "./attributes.ts";
import type { Lines } from "./hem.ts";

const values = (key: AttrKey, category: Category) => optionsFor(key, category).map((o) => o.value);
const choice = (list: string[]) => z.enum(list as [string, ...string[]]);

/** What Claude must return for one photo. */
export const PhotoReading = z.object({
  problem: z.enum(["none", "no_garment", "too_blurry"]),
  garments: z.array(z.object({
    category: z.enum(["pants", "skirt", "top", "outer"]),
    length: choice([...new Set([...values("length", "pants"), ...values("length", "top")])]),
    width: choice(values("width", "pants")),
    color: choice(values("color", "pants")),
    material: choice(values("material", "pants")),
    hem_lines: z.object({ waist_y: z.number(), crotch_y: z.number(), hem_y: z.number() }).nullable(),
  })),
});
export type PhotoReading = z.infer<typeof PhotoReading>;

export type Found = { attrs: Attributes; lines?: Lines };
export type AnalyzeResult = { ok: true; found: Found[] } | { ok: false; code: string; message: string };

/** Converts pixel rows to fractions of the image, and rejects rows that cannot be a pair of trousers. */
export function toLines(l: { waist_y: number; crotch_y: number; hem_y: number } | null, height: number): Lines | undefined {
  if (!l) return undefined;
  const waist = l.waist_y / height, crotch = l.crotch_y / height, hem = l.hem_y / height;
  const ok = waist >= 0 && hem <= 1 && crotch - waist > 0.05 && hem - crotch > 0.1;
  return ok ? { waist, crotch, hem } : undefined;
}

export function toFound(reading: PhotoReading, height: number): Found[] {
  return reading.garments.slice(0, 4).map((g) => {
    const attrs = { category: g.category } as Attributes;
    for (const k of ATTR_KEYS) attrs[k] = values(k, g.category).includes(g[k]) ? g[k] : "unknown";
    const lines = g.category === "pants" ? toLines(g.hem_lines, height) : undefined;
    return lines ? { attrs, lines } : { attrs };
  });
}

/** Reads width and height from a JPEG's frame header. */
export function jpegSize(b: Uint8Array): { width: number; height: number } | null {
  if (b[0] !== 0xff || b[1] !== 0xd8) return null;
  let i = 2;
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) return null;
    const m = b[i + 1];
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc)
      return { height: (b[i + 5] << 8) | b[i + 6], width: (b[i + 7] << 8) | b[i + 8] };
    i += 2 + ((b[i + 2] << 8) | b[i + 3]);
  }
  return null;
}
