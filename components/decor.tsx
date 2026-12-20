import type { PictureId } from "@/lib/data";
import STICKERS from "@/lib/stickers.json";
import WORDMARK from "@/lib/wordmark.json";

/** The balloon logo. Seams are drawn over the filled letters, so overlaps stay visible. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <svg className={`wordmark ${className}`} viewBox={`0 0 ${WORDMARK.w} ${WORDMARK.h}`} preserveAspectRatio="none" aria-hidden="true">
      {WORDMARK.paths.map((d, i) => <path key={i} d={d} data-i={i} style={{ "--i": i } as React.CSSProperties} fill="currentColor" fillRule="evenodd" />)}
      {WORDMARK.paths.map((d, i) => <path key={i} d={d} data-i={i} style={{ "--i": i } as React.CSSProperties} className="seam" vectorEffect="non-scaling-stroke" />)}
    </svg>
  );
}

/** A garment photo with a die-cut white border. */
export function Sticker({ id, className = "", alt = "", eager }: { id: PictureId; className?: string; alt?: string; eager?: boolean }) {
  const s = STICKERS[id];
  return <img src={`/stickers/${id}.webp`} width={s.w} height={s.h} alt={alt} className={`sticker ${className}`} loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} />;
}

const spikes = (lengths: number[], inner: number) => lengths.map((r, i) => {
  const a = (i / lengths.length) * Math.PI * 2 - 1.4, b = a + Math.PI / lengths.length;
  return [[r, a], [inner, b]].map(([d, t]) => `${(50 + d * Math.cos(t)).toFixed(1)} ${(50 + d * Math.sin(t)).toFixed(1)}`).join("L");
}).join("L");
const BURST = `M${spikes([49, 30, 42, 27, 48, 34, 40, 29, 47, 26, 44, 33], 9)}Z`;

export function Burst({ className = "" }: { className?: string }) {
  return <svg className={`burst ${className}`} viewBox="0 0 100 100" aria-hidden="true"><path d={BURST} vectorEffect="non-scaling-stroke" /></svg>;
}

/** A four-hole sewing button. */
export function SewingButton({ className = "" }: { className?: string }) {
  return (
    <svg className={`sew ${className}`} viewBox="0 0 60 60" aria-hidden="true">
      <circle cx="30" cy="30" r="28" fill="currentColor" /><circle cx="30" cy="30" r="20" fill="none" stroke="#12100f" strokeOpacity=".28" strokeWidth="1.5" />
      {[[24, 24], [36, 24], [24, 36], [36, 36]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="3" fill="#12100f" />)}
      <path d="M24 24L36 36M36 24L24 36" stroke="#c2286b" strokeWidth="2" />
    </svg>
  );
}

const CAP = `M${Array.from({ length: 48 }, (_, i) => {
  const a = (i / 48) * Math.PI * 2, r = i % 2 ? 49 : 45.5;
  return `${(50 + r * Math.cos(a)).toFixed(1)} ${(50 + r * Math.sin(a)).toFixed(1)}`;
}).join("L")}Z`;

/** A bottle-cap badge with a short line of text. */
export function Cap({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`cap ${className}`}>
      <svg viewBox="0 0 100 100" aria-hidden="true"><path d={CAP} /><circle cx="50" cy="50" r="39" /></svg>
      <p>{children}</p>
    </div>
  );
}

/** A strip of measuring tape that slides as the page scrolls. */
export function TapeBand() {
  return <div className="tape-band" aria-hidden="true"><div>{Array.from({ length: 90 }, (_, i) => <i key={i}>{i + 1}</i>)}</div></div>;
}

const STARS = [[6, 12, 9], [17, 34, 6], [29, 8, 7], [41, 26, 5], [52, 60, 8], [63, 14, 6], [72, 44, 9], [84, 22, 6], [93, 58, 7], [12, 66, 6], [34, 82, 8], [78, 84, 6]];
export function Stars({ className = "" }: { className?: string }) {
  return (
    <svg className={`stars ${className}`} viewBox="0 0 200 200" aria-hidden="true">
      {STARS.map(([x, y, r], i) => (
        <path key={i} transform={`translate(${x * 2} ${y * 2}) rotate(${i * 37}) scale(${r / 10})`} d="M0-10L2.6-3.4 9.5-3.1 4.1 1.3 5.9 8.1 0 4.2-5.9 8.1-4.1 1.3-9.5-3.1-2.6-3.4Z" />
      ))}
    </svg>
  );
}
