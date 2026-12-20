"use client";
import Link from "next/link";
import { useState } from "react";
import { GarmentPicture } from "@/components/picture";
import { useStore, type Entry, type Status } from "@/lib/store";

const TABS: { kind: Entry["kind"]; label: string; empty: string; href: string; action: string }[] = [
  { kind: "outfit", label: "저장한 코디", empty: "아직 저장한 코디가 없어요", href: "/look", action: "착장 고르기" },
  { kind: "repair", label: "수선 예정", empty: "맡기려는 옷이 아직 없어요", href: "/look", action: "착장 고르기" },
  { kind: "recycle", label: "모아둔 옷", empty: "보내려고 모아둔 옷이 없어요", href: "/recycle", action: "받아 주는 곳 찾기" },
];
const NEXT: Record<Entry["kind"], { from: string; to: Status; action: string; done: string }> = {
  outfit: { from: "아직 안 입어 봤어요", to: "reworn", action: "다시 입었어요", done: "다시 입은 옷" },
  repair: { from: "수선 전이에요", to: "repaired", action: "수선했어요", done: "수선한 옷" },
  recycle: { from: "모으는 중이에요", to: "handed", action: "보냈어요", done: "보낸 옷" },
};
const TWO_WEEKS = 14 * 864e5;
const date = new Intl.DateTimeFormat("ko-KR", { month: "long", day: "numeric" });

export default function MyPage() {
  const { entries, aiConsent, ready, update, clear } = useStore();
  const [tab, setTab] = useState<Entry["kind"]>("outfit");
  const [asking, setAsking] = useState(false);
  if (!ready) return <div className="page" aria-busy="true" />;
  const now = TABS.find((t) => t.kind === tab)!;
  const list = entries.filter((e) => e.kind === tab);
  const due = entries.find((e) => !e.asked && e.status !== NEXT[e.kind].to && Date.now() - e.createdAt > TWO_WEEKS);
  return (
    <div className="page">
      <h1>내 기록</h1>
      <p>기록은 이 기기에만 저장돼요. 브라우저 데이터를 지우면 함께 사라져요.</p>
      {due && (
        <div className="due"><p><b>{due.garment.name}</b>, 어떻게 됐나요?</p>
          <div className="row"><button className="btn" onClick={() => update(due.id, { status: NEXT[due.kind].to, asked: true })}>{NEXT[due.kind].action}</button>
            <button className="btn ghost" onClick={() => update(due.id, { asked: true })}>아직이에요</button></div></div>
      )}
      <div className="tabs" role="group" aria-label="기록 종류">
        {TABS.map((t) => <button key={t.kind} aria-pressed={tab === t.kind} onClick={() => setTab(t.kind)}>{t.label} <span>{entries.filter((e) => e.kind === t.kind).length}</span></button>)}
      </div>
      {list.length === 0 ? (
        <div className="empty"><h2>{now.empty}</h2><Link className="btn" href={now.href}>{now.action}</Link></div>
      ) : (
        <ul className="entries">
          {list.map((e) => {
            const n = NEXT[e.kind], done = e.status === n.to;
            return (
              <li key={e.id}>
                <div className="thumb"><GarmentPicture garment={e.garment} /></div>
                <div><h2>{e.garment.name}</h2><p>{date.format(e.createdAt)}{e.look && `, ${e.look.name}`}</p>
                  {e.request && <details><summary>요청문 보기</summary><p className="pre">{e.request}</p></details>}</div>
                <div className="state"><span data-done={done}>{done ? n.done : n.from}</span>
                  <button className="btn ghost" onClick={() => update(e.id, { status: done ? ({ outfit: "saved", repair: "planned", recycle: "collected" } as const)[e.kind] : n.to })}>{done ? "되돌리기" : n.action}</button></div>
              </li>
            );
          })}
        </ul>
      )}
      {(entries.length > 0 || aiConsent) && (
        <div className="wipe">{asking ? (
          <><p>저장한 코디, 수선 예정, 모아둔 옷과 AI 사진 읽기 동의를 모두 지울까요? 되돌릴 수 없어요.</p>
            <div className="row"><button className="btn" onClick={() => { clear(); setAsking(false); }}>모두 지우기</button><button className="btn ghost" onClick={() => setAsking(false)}>그대로 두기</button></div></>
        ) : <button className="text-link" onClick={() => setAsking(true)}>기록 모두 지우기</button>}</div>
      )}
    </div>
  );
}
