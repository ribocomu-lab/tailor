"use client";
import { useState } from "react";
import { Sticker } from "@/components/decor";
import { withObject } from "@/lib/attributes";
import { BINS, DISTRICTS } from "@/lib/places";
import { recommend, type Amount, type Answer, type Condition, type Kind } from "@/lib/recycle";
import { useStore } from "@/lib/store";

const KIND: [Kind, string][] = [["clothes", "일반 옷"], ["underwear", "속옷·양말"], ["uniform", "교복·단체복"]];
const CONDITION: [Condition, string][] = [["clean", "깨끗하고 멀쩡해요"], ["worn", "약한 보풀이나 얼룩이 있어요"], ["damaged", "찢어지거나 많이 상했어요"]];
const AMOUNT: [Amount, string][] = [["few", "한두 벌"], ["box", "한 상자"], ["boxes", "세 상자 넘게"]];
const OTHER = "서울 밖";

function Choice<T extends string>({ legend, name, options, value, onChange }: {
  legend: string; name: string; options: [T, string][]; value: T; onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="choices">
        {options.map(([v, label]) => (
          <label key={v}><input type="radio" name={name} checked={value === v} onChange={() => onChange(v)} /><span>{label}</span></label>
        ))}
      </div>
    </fieldset>
  );
}

export default function RecyclePage() {
  const { garment, add } = useStore();
  const [a, setA] = useState<Answer>({ kind: "clothes", condition: "clean", amount: "few" });
  const [area, setArea] = useState("성북구");
  const [town, setTown] = useState("");
  const [kept, setKept] = useState(false);
  const r = recommend(a);
  const office = DISTRICTS.find((d) => d.name === area);
  const search = `https://search.naver.com/search.naver?query=${encodeURIComponent(`${town} 헌옷 의류 배출 방법`)}`;

  return (
    <div className="page">
      <div className="recycle-top"><h1>이 옷, 어디로<br />보내면 좋을까요?</h1><Sticker id="stripe-cardigan" eager /><Sticker id="brogues" eager /></div>
      <div className="split wide-right">
        <form className="ask" onSubmit={(e) => e.preventDefault()}>
          <Choice legend="옷 종류" name="kind" options={KIND} value={a.kind} onChange={(kind) => setA({ ...a, kind })} />
          <Choice legend="상태" name="condition" options={CONDITION} value={a.condition} onChange={(condition) => setA({ ...a, condition })} />
          <Choice legend="양" name="amount" options={AMOUNT} value={a.amount} onChange={(amount) => setA({ ...a, amount })} />
          <label className="field"><span>사는 곳</span>
            <select value={area} onChange={(e) => setArea(e.target.value)}>{DISTRICTS.map((d) => <option key={d.name}>{d.name}</option>)}<option>{OTHER}</option></select>
          </label>
          {area === OTHER && <label className="field"><span>시·군·구 이름</span><input value={town} placeholder="예: 부산 금정구" onChange={(e) => setTown(e.target.value)} /></label>}
        </form>
        <section className="answer" aria-live="polite">
          <h2>{r.message}</h2>
          {r.showOffice && (
            <div className="office">
              {office ? (
                <><p>{office.name}청 홈페이지에서 ‘의류 배출’이나 ‘대형·생활폐기물’을 찾아보거나 청소 담당 부서에 물어보세요.</p>
                  <a className="btn" href={office.url} target="_blank" rel="noreferrer">{office.name}청 홈페이지 열기</a></>
              ) : (
                <><p>사는 곳의 시청이나 구청 안내를 찾아 드릴게요.</p>
                  {town.trim() ? <a className="btn" href={search} target="_blank" rel="noreferrer">{town.trim()} 배출 방법 검색하기</a> : <p className="hint">시·군·구 이름을 적어 주세요.</p>}</>
              )}
              {a.condition === "damaged" && <p className="hint">버리기 전에 행주나 에코백, 다른 옷을 고칠 때 덧댈 천으로 쓸 수 있는지 살펴보세요.</p>}
            </div>
          )}
          {r.places.length > 0 && (
            <ul className="places">
              {r.places.map((p) => (
                <li key={p.id}>
                  <h3>{p.name}</h3><p>{p.how}</p>
                  <dl><dt>받아요</dt><dd>{p.accepts}</dd><dt>받지 않아요</dt><dd>{p.rejects}</dd><dt>비용</dt><dd>{p.cost}</dd></dl>
                  <a href={p.url} target="_blank" rel="noreferrer">공식 페이지에서 확인</a><small>{p.verifiedAt} 확인</small>
                </li>
              ))}
            </ul>
          )}
          {r.showBins && (
            <div className="bins">
              <h3>의류수거함</h3>
              {area === BINS.district ? (
                <>
                  <p>공공데이터에 등록된 곳 중 일부예요. 위치가 바뀌었다면 {BINS.office}({BINS.tel})에 확인해 주세요.</p>
                  <ul>{BINS.items.map((b) => (
                    <li key={b.address}><a target="_blank" rel="noreferrer" href={`https://map.naver.com/p/search/${encodeURIComponent(`서울 성북구 ${b.address}`)}`}>{b.address}</a><span>{b.spot}</span></li>
                  ))}</ul>
                  <small><a href={BINS.source} target="_blank" rel="noreferrer">전국의류수거함표준데이터</a>, {BINS.asOf} 기준</small>
                </>
              ) : (
                <p>이 지역의 수거함 목록은 아직 없어요. {office ? <a href={office.url} target="_blank" rel="noreferrer">{office.name}청에서 확인하기</a> : "사는 곳의 구청에 확인해 주세요."}</p>
              )}
            </div>
          )}
          {garment && a.condition !== "damaged" && (
            <div className="keep">
              <p>비교하던 <b>{garment.name}</b>{withObject(garment.name).slice(-1)} 보낼 옷으로 담아 둘까요?</p>
              <button className="btn ghost" disabled={kept} onClick={() => { add({ kind: "recycle", garment, status: "collected" }); setKept(true); }}>{kept ? "모아둔 옷에 담았어요" : "모아둔 옷에 담기"}</button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
