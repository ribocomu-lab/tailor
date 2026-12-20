"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Missing, Steps } from "@/components/chrome";
import { HemTool } from "@/components/hem-tool";
import { GarmentPicture } from "@/components/picture";
import { SAMPLE_KNEE_CM } from "@/lib/data";
import { clampCut, cmToCut, cutToCm, PRESETS, presetLabel, requestText, shortenedRatio, type Lines } from "@/lib/hem";
import { useStore } from "@/lib/store";

const num = (s: string) => { const n = Number(s); return Number.isFinite(n) ? n : 0; };

export default function ReformPage() {
  const { garment, look, kneeCm, reform, ready, set } = useStore();
  const router = useRouter();
  const [lines, setLines] = useState<Lines>({ waist: 0.06, crotch: 0.36, hem: 0.94 });
  const [cut, setCut] = useState(0.94);
  const [total, setTotal] = useState("");
  const [knee, setKnee] = useState("");
  const [ratio, setRatio] = useState(0.66);
  const [loadedFor, setLoaded] = useState("");

  useEffect(() => {
    if (!ready || !garment || loadedFor === garment.id) return;
    const l = garment.lines ?? { waist: 0.06, crotch: 0.36, hem: 0.94 };
    const k = kneeCm ?? (garment.sample ? SAMPLE_KNEE_CM : undefined);
    const want = PRESETS.find((p) => p.value === look?.attrs.length);
    setLines(l);
    setTotal(garment.totalCm ? String(garment.totalCm) : "");
    setKnee(k ? String(k) : "");
    setCut(reform?.cut ?? (want && k && garment.totalCm ? cmToCut(k + want.offset, l, garment.totalCm) : l.hem));
    setLoaded(garment.id);
    if (garment.photo) {
      const i = new Image();
      i.onload = () => setRatio(i.width / i.height);
      i.src = garment.photo;
    }
  }, [ready, garment, look, kneeCm, reform, loadedFor]);

  const totalCm = num(total) >= 40 && num(total) <= 140 ? num(total) : undefined;
  const knees = num(knee) >= 35 && num(knee) <= 80 ? num(knee) : undefined;
  const cm = totalCm ? cutToCm(cut, lines, totalCm) : undefined;
  const position = cm && knees ? presetLabel(cm, knees) : undefined;
  const percent = Math.round(shortenedRatio(cut, lines) * 100);
  const text = useMemo(() => garment ? requestText({
    name: garment.name, keepWidth: true, totalCm, targetCm: cm, ratio: percent / 100, position,
  }) : "", [garment, totalCm, cm, percent, position]);

  if (!ready) return <div className="page" aria-busy="true" />;
  if (!garment) return <Missing title="고칠 옷을 먼저 골라 주세요" href="/closet" action="내 옷 고르기" />;
  if (garment.attrs.category !== "pants")
    return <Missing title="기장 미리보기는 바지만 할 수 있어요" href="/guide" action="리폼 가이드 보기" />;

  const moveLine = (key: "waist" | "hem", v: number) => {
    const next = { ...lines, [key]: v };
    next.crotch = next.waist + (next.hem - next.waist) * 0.34;
    setLines(next);
    setCut(key === "hem" && percent === 0 ? next.hem : clampCut(cut, next));
  };

  return (
    <div className="page">
      <Steps now={3} />
      <h1>어디까지 줄일까요?</h1>
      <div className="fitting">
        <figure className="before"><div className="board plain"><GarmentPicture garment={garment} /></div><figcaption>지금</figcaption></figure>
        <figure className="after">
          <div className="stage"><HemTool garment={garment} lines={lines} cut={cut} onCut={setCut} totalCm={totalCm} ratio={ratio} /></div>
          <figcaption>고친 뒤 예상 모습</figcaption>
        </figure>
        <div className="panel">
          <p className="result" aria-live="polite">
            {totalCm && cm ? <>{Math.round(totalCm)}cm<span>에서</span> <b>{Math.round(cm)}cm</b></> : percent ? <>지금보다 <b>{percent}%</b> 짧게</> : "원래 길이"}
            {position && <small>{position}</small>}
          </p>
          {totalCm && knees ? (
            <div className="presets" role="group" aria-label="길이 고르기">
              {PRESETS.map((p) => (
                <button key={p.value} aria-pressed={position === p.label} disabled={knees + p.offset >= totalCm}
                  onClick={() => setCut(cmToCut(knees + p.offset, lines, totalCm))}>{p.label}</button>
              ))}
            </div>
          ) : <p className="hint">총장과 무릎까지 길이를 넣으면 길이를 버튼으로 고를 수 있어요.</p>}
          {totalCm && cm && (
            <div className="nudge">
              <button onClick={() => setCut(cmToCut(Math.round(cm) - 1, lines, totalCm))}>1cm 짧게</button>
              <button onClick={() => setCut(cmToCut(Math.round(cm) + 1, lines, totalCm))}>1cm 길게</button>
            </div>
          )}
          <div className="measures">
            <label className="field"><span>바지 총장 (cm)</span>
              <input inputMode="decimal" value={total} onChange={(e) => setTotal(e.target.value)} aria-describedby="m-hint" aria-invalid={!!total && !totalCm} /></label>
            <label className="field"><span>허리에서 무릎까지 (cm)</span>
              <input inputMode="decimal" value={knee} onChange={(e) => setKnee(e.target.value)} aria-invalid={!!knee && !knees} /></label>
          </div>
          <p className="hint" id="m-hint">
            {(total && !totalCm) || (knee && !knees) ? "총장은 40~140cm, 무릎까지는 35~80cm 사이로 적어 주세요."
              : garment.sample ? "샘플에는 예시 치수를 넣어 두었어요." : "허리 윗단부터 잰 길이를 적어 주세요."}
          </p>
          {garment.photo && (
            <details open>
              <summary>사진에 기준선 맞추기</summary>
              <label className="range"><span>허리 윗단</span><input type="range" min={0} max={0.4} step={0.005} value={lines.waist} onChange={(e) => moveLine("waist", +e.target.value)} /></label>
              <label className="range"><span>원래 밑단</span><input type="range" min={0.6} max={1} step={0.005} value={lines.hem} onChange={(e) => moveLine("hem", +e.target.value)} /></label>
            </details>
          )}
          <ul className="care">
            <li>예상 모습이에요. 실제 길이와 가능 여부는 수선처에서 확인하세요.</li>
            <li>한 번 자르면 되돌리기 어려우니 입어 보고 다시 재세요.</li>
            <li>옆트임이나 밑단 장식이 있으면 수선처에 알려 주세요.</li>
          </ul>
          <button className="btn wide" disabled={percent === 0} onClick={() => {
            set({ reform: { cut, text, targetCm: cm ? Math.round(cm) : undefined }, kneeCm: garment.sample ? kneeCm : knees,
              garment: { ...garment, lines, totalCm } });
            router.push("/reform/request");
          }}>이 길이로 요청문 만들기</button>
          {percent === 0 && <p className="hint">리본을 위로 올려 길이를 정해 주세요.</p>}
          <p className="aside">더 입기 어려운 옷인가요? <Link href="/recycle">받아 주는 곳 찾기</Link></p>
        </div>
      </div>
    </div>
  );
}
