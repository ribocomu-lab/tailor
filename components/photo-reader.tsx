"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { AnalyzeResult, Found } from "@/lib/analysis";
import { useStore } from "@/lib/store";

type Phase = "checking" | "off" | "ask" | "reading" | "done" | "error";

/** Sends one uploaded photo to Claude after the person agrees, then hands back the garments it found. */
export function PhotoReader({ photo, read, onFound }: { photo: string; read?: boolean; onFound: (found: Found[]) => void }) {
  const { aiConsent, set } = useStore();
  const [phase, setPhase] = useState<Phase>(read ? "done" : "checking");
  const [error, setError] = useState("");
  const found = useRef(onFound);
  found.current = onFound;
  const request = useRef<AbortController | null>(null);

  const run = useCallback(async () => {
    request.current?.abort();
    const c = (request.current = new AbortController());
    setPhase("reading");
    try {
      const body = await (await fetch(photo)).blob();
      const r = await fetch("/api/analyze", { method: "POST", body, headers: { "content-type": "image/jpeg" }, signal: c.signal });
      const result: AnalyzeResult = await r.json();
      if (c.signal.aborted) return;
      if (!result.ok) { setError(result.message); setPhase("error"); return; }
      found.current(result.found);
      setPhase("done");
    } catch {
      if (c.signal.aborted) return;
      setError("인터넷 연결을 확인하고 다시 시도해 주세요.");
      setPhase("error");
    }
  }, [photo]);

  const consent = useRef(aiConsent);
  consent.current = aiConsent;
  useEffect(() => {
    if (read) return;
    let live = true;
    fetch("/api/analyze").then((r) => r.json()).then(({ enabled }) => {
      if (!live) return;
      if (!enabled) setPhase("off");
      else if (consent.current) run();
      else setPhase("ask");
    }).catch(() => live && setPhase("off"));
    return () => { live = false; request.current?.abort(); };
    // `read` turns true after a successful run; that must not restart or cancel anything.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run]);

  if (phase === "checking") return <p className="reader" aria-busy="true">사진을 준비하고 있어요.</p>;
  if (phase === "off") return <p>보이는 특징을 직접 골라 주세요.</p>;
  if (phase === "ask") return (
    <div className="reader">
      <p>사진을 Claude AI에 보내 길이, 폭, 색, 소재를 읽어요. Tailor 서버에는 저장하지 않아요. <Link href="/privacy">자세히 보기</Link></p>
      <button className="btn" onClick={() => { set({ aiConsent: true }); run(); }}>동의하고 사진 읽기</button>
      <p className="hint">원하지 않으면 아래에서 직접 골라도 돼요.</p>
    </div>
  );
  if (phase === "reading") return (
    <div className="reader" role="status"><p>사진에서 옷의 특징을 읽고 있어요.</p><span className="stitching" />
      <button className="text-link" onClick={() => { request.current?.abort(); setPhase("ask"); }}>멈추기</button></div>
  );
  if (phase === "error") return (
    <div className="reader" role="alert"><p>{error}</p><button className="btn ghost" onClick={run}>다시 읽기</button></div>
  );
  return <p role="status">사진에서 읽은 특징이에요. 다르게 보이면 바꿔 주세요.</p>;
}
