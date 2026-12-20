"use client";
/** Shrinks a photo in the browser. Re-encoding also drops location metadata. */
export async function shrink(file: File, max = 1200): Promise<string> {
  if (file.size > 20 * 1024 * 1024) throw new Error("20MB보다 작은 사진을 골라 주세요.");
  let bmp: ImageBitmap;
  try {
    bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    throw new Error("이 사진은 열 수 없어요. JPG, PNG, WebP 사진으로 다시 올려 주세요.");
  }
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * k);
  c.height = Math.round(bmp.height * k);
  const g = c.getContext("2d")!;
  g.fillStyle = "#fff";
  g.fillRect(0, 0, c.width, c.height);
  g.drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.85);
}
