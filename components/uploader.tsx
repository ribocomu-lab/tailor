"use client";
import { useEffect, useRef, useState } from "react";
import { shrink } from "@/lib/photo";

export function Uploader({ title, hint, onPhoto }: { title: string; hint: string; onPhoto: (src: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [over, setOver] = useState(false);
  const done = useRef(onPhoto);
  done.current = onPhoto;

  async function take(file?: File | null) {
    if (!file) return;
    setBusy(true);
    setError("");
    try { done.current(await shrink(file)); } catch (e) { setError((e as Error).message); } finally { setBusy(false); }
  }
  useEffect(() => {
    const paste = (e: ClipboardEvent) => {
      const f = [...(e.clipboardData?.files ?? [])].find((x) => x.type.startsWith("image/"));
      if (f) take(f);
    };
    window.addEventListener("paste", paste);
    return () => window.removeEventListener("paste", paste);
  }, []);

  return (
    <div>
      <label className="drop" data-over={over}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files[0]); }}>
        <input type="file" accept="image/*" onChange={(e) => { take(e.target.files?.[0]); e.target.value = ""; }} />
        <strong>{busy ? "사진을 준비하고 있어요" : title}</strong>
        <span>{hint}</span>
      </label>
      {error && <p className="error" role="alert">{error}</p>}
    </div>
  );
}
