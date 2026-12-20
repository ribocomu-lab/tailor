"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Missing, Steps } from "@/components/chrome";
import { DISTRICTS } from "@/lib/places";
import { REPAIRS } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function RequestPage() {
  const { garment, look, reform, ready, add } = useStore();
  const [text, setText] = useState("");
  const [copied, setCopied] = useState<"" | "ok" | "fail">("");
  const [area, setArea] = useState("성북구");
  const [planned, setPlanned] = useState(false);
  useEffect(() => { if (reform) setText(reform.text); }, [reform]);

  if (!ready) return <div className="page" aria-busy="true" />;
  if (!garment || !reform) return <Missing title="줄일 길이를 먼저 정해 주세요" href="/reform" action="길이 정하기" />;

  async function copy() {
    try { await navigator.clipboard.writeText(text); setCopied("ok"); } catch { setCopied("fail"); }
  }
  return (
    <div className="page">
      <Steps now={4} />
      <h1>수선처에 이렇게 말하면 돼요</h1>
      <div className="request">
        <section className="ticket" aria-label="수선 요청문">
          <textarea value={text} rows={7} aria-label="수선 요청문" onChange={(e) => { setText(e.target.value); setCopied(""); }} />
          <div className="row">
            <button className="btn" onClick={copy}>{copied === "ok" ? "복사했어요" : "수선 요청 내용 복사"}</button>
            <button className="btn ghost" disabled={planned} onClick={() => { add({ kind: "repair", garment: garment!, look, request: text, status: "planned" }); setPlanned(true); }}>
              {planned ? "내 기록에 담았어요" : "내 기록에 담기"}
            </button>
          </div>
          <p className="hint" role="status">{copied === "fail" ? "자동으로 복사하지 못했어요. 글을 길게 눌러 직접 복사해 주세요." : ""}</p>
        </section>
        <section>
          <h2>가까운 수선집</h2>
          <div className="near">
            <label className="field"><span>지역</span>
              <select value={area} onChange={(e) => setArea(e.target.value)}>{DISTRICTS.map((d) => <option key={d.name}>{d.name}</option>)}</select>
            </label>
            <a className="btn" target="_blank" rel="noreferrer" href={`https://map.naver.com/p/search/${encodeURIComponent(`서울 ${area} 옷수선`)}`}>네이버 지도에서 찾기</a>
          </div>
          <h2>집에서 맡기기</h2>
          <ul className="shops">
            {REPAIRS.map((r) => (
              <li key={r.id}>
                <h3>{r.name}</h3>
                <dl><dt>요금</dt><dd>{r.price}</dd><dt>지역</dt><dd>{r.region}</dd><dt>방법</dt><dd>{r.how}</dd></dl>
                <a href={r.url} target="_blank" rel="noreferrer">공식 페이지에서 확인</a>
                <small>{r.verifiedAt} 확인</small>
              </li>
            ))}
          </ul>
          <p className="hint">배송비나 최소 주문 금액이 따로 있을 수 있어요. Tailor와 제휴한 곳은 아니에요.</p>
          <p className="aside">직접 고쳐 보고 싶다면 <Link href="/guide/pants-hem">바지 기장 줄이기 가이드</Link></p>
        </section>
      </div>
    </div>
  );
}
