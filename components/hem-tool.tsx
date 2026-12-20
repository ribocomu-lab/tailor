"use client";
import { useRef, useState } from "react";
import { PICTURES, type Garment } from "@/lib/data";
import { clampCut, cmToCut, cutToCm, shortenedRatio, type Lines } from "@/lib/hem";
import { Cutout } from "./picture";

type Props = {
  garment: Garment; lines: Lines; cut: number; onCut: (cut: number) => void;
  totalCm?: number; eager?: boolean; ratio?: number;
};

/** Trousers with a ribbon on the hem. Drag the ribbon, or use the arrow keys, to set the new length. */
export function HemTool({ garment, lines, cut, onCut, totalCm, eager, ratio }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const grab = useRef<number | null>(null);
  const [dragging, setDragging] = useState(false);

  const size = garment.picture ? PICTURES[garment.picture] : undefined;
  const at = (clientY: number) => {
    const r = box.current!.getBoundingClientRect();
    return (clientY - r.top) / r.height;
  };
  const percent = Math.round(shortenedRatio(cut, lines) * 100);
  const cm = totalCm ? Math.round(cutToCm(cut, lines, totalCm)) : undefined;
  const readout = cm ? `${cm}cm` : percent === 0 ? "원래 길이" : `${percent}% 짧게`;

  function onKeyDown(e: React.KeyboardEvent) {
    const big = e.shiftKey ? 5 : 1;
    const move = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[e.key];
    if (move) {
      e.preventDefault();
      onCut(totalCm ? cmToCut(Math.round(cutToCm(cut, lines, totalCm)) + move * big, lines, totalCm)
        : clampCut(cut + move * big * 0.01, lines));
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      onCut(clampCut(e.key === "Home" ? 0 : 1, lines));
    }
  }

  const ticks = totalCm ? Array.from({ length: Math.floor(totalCm / 5) + 1 }, (_, i) => i * 5) : [];

  return (
    <div className="hem" ref={box} data-dragging={dragging} data-photo={!garment.picture}
      style={{ aspectRatio: size ? `${size.w} / ${size.h}` : ratio, "--cut": `${cut * 100}%` } as React.CSSProperties}>
      {garment.picture ? (
        <>
          <Cutout id={garment.picture} className="hem-ghost" eager={eager} />
          <Cutout id={garment.picture} alt={garment.name} className="hem-kept" eager={eager} />
        </>
      ) : (
        <>
          <img src={garment.photo} alt={garment.name} className="hem-full" draggable={false} />
          <div className="hem-veil" />
        </>
      )}
      {totalCm && (
        <div className="tape" aria-hidden="true" style={{ top: `${lines.waist * 100}%`, height: `${(lines.hem - lines.waist) * 100}%` }}>
          {ticks.map((t) => (
            <i key={t} style={{ top: `${(t / totalCm) * 100}%` }} data-major={t % 10 === 0}>{t % 10 === 0 && t > 0 ? t : ""}</i>
          ))}
        </div>
      )}
      <div className="hem-line" role="slider" tabIndex={0} aria-label="밑단 위치" aria-orientation="vertical"
        aria-valuemin={cmRound(clampCut(0, lines))} aria-valuemax={cmRound(lines.hem)} aria-valuenow={cmRound(cut)} aria-valuetext={readout}
        onKeyDown={onKeyDown}
        onPointerDown={(e) => {
          if (grab.current !== null) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          grab.current = at(e.clientY) - cut;
          setDragging(true);
        }}
        onPointerMove={(e) => { if (grab.current !== null) onCut(clampCut(at(e.clientY) - grab.current, lines)); }}
        onLostPointerCapture={() => { grab.current = null; setDragging(false); }}>
        <span className="hem-stitch" />
        <Cutout id="pink-bow" className="hem-bow" eager={eager} />
        <output className="hem-read">{readout}</output>
      </div>
    </div>
  );

  function cmRound(c: number) {
    return Math.round(totalCm ? cutToCm(c, lines, totalCm) : c * 100);
  }
}
