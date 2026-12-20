import { PICTURES, type Garment, type Look, type PictureId, type Piece } from "@/lib/data";

export function Cutout({ id, alt = "", className, style, eager }: {
  id: PictureId; alt?: string; className?: string; style?: React.CSSProperties; eager?: boolean;
}) {
  const p = PICTURES[id];
  return (
    <img src={`/garments/${id}.webp`} width={p.w} height={p.h} alt={alt} className={className} style={style}
      loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} />
  );
}

export function Collage({ pieces, label, eager }: { pieces: Piece[]; label: string; eager?: boolean }) {
  return (
    <div className="collage" role="img" aria-label={label}>
      {pieces.map((p) => (
        <Cutout key={p.picture} id={p.picture} eager={eager} style={{
          left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}%`,
          rotate: p.r ? `${p.r}deg` : undefined,
          clipPath: p.cut ? `inset(0 0 ${(1 - p.cut) * 100}% 0)` : undefined,
        }} />
      ))}
    </div>
  );
}

export function LookPicture({ look }: { look: Look }) {
  if (look.pieces) return <Collage pieces={look.pieces} label={look.name} />;
  return <img className="photo" src={look.photo} alt={look.name} />;
}
export function GarmentPicture({ garment }: { garment: Garment }) {
  if (garment.picture) return <Cutout id={garment.picture} alt={garment.name} className="single" />;
  return <img className="photo" src={garment.photo} alt={garment.name} />;
}
