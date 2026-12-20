"use client";
import { useRef } from "react";
import type { PictureId } from "@/lib/data";
import { Sticker } from "./decor";

/** A hero sticker that can be picked up with a mouse and left anywhere. Touch keeps scrolling the page. */
export function Toy({ id, className }: { id: PictureId; className: string }) {
  const el = useRef<HTMLSpanElement>(null);
  const at = useRef({ x: 0, y: 0 });
  const grab = useRef<{ x: number; y: number } | null>(null);
  const drop = () => { grab.current = null; el.current?.removeAttribute("data-held"); };
  return (
    <span ref={el} className={`toy ${className}`} aria-hidden="true"
      onPointerDown={(e) => {
        if (e.pointerType === "touch" || e.button !== 0) return;
        e.preventDefault();
        e.currentTarget.setPointerCapture(e.pointerId);
        grab.current = { x: e.clientX - at.current.x, y: e.clientY - at.current.y };
        e.currentTarget.dataset.held = "true";
      }}
      onPointerMove={(e) => {
        if (!grab.current) return;
        at.current = { x: e.clientX - grab.current.x, y: e.clientY - grab.current.y };
        e.currentTarget.style.translate = `${at.current.x}px ${at.current.y}px`;
      }}
      onPointerUp={drop} onPointerCancel={drop} onLostPointerCapture={drop}>
      <Sticker id={id} eager />
    </span>
  );
}
