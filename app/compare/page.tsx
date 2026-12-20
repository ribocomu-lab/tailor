"use client";
import Link from "next/link";
import { useState } from "react";
import { Missing, Steps } from "@/components/chrome";
import { GarmentPicture, LookPicture } from "@/components/picture";
import { ATTR_LABEL } from "@/lib/attributes";
import { compare, headline, type Row } from "@/lib/compare";
import { useStore } from "@/lib/store";

function Group({ title, rows, lead }: { title: string; rows: Row[]; lead?: string }) {
  if (!rows.length) return null;
  return (
    <section className="group">
      <h2>{title}</h2>
      <table>
        <thead className="sr"><tr><th>특징</th><th>원하는 착장</th><th>내 옷</th><th>할 일</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.key} data-verdict={r.verdict}>
              <th scope="row">{ATTR_LABEL[r.key]}</th><td>{r.want}</td><td>{r.have}</td>
              <td className="do">{r.action ? <Link className={r.key === lead ? "btn" : "btn ghost"} href={r.action.href}>{r.action.label}</Link> : r.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default function ComparePage() {
  const { look, garment, picked, ready, add } = useStore();
  const [saved, setSaved] = useState(false);
  if (!ready) return <div className="page" aria-busy="true" />;
  if (!look) return <Missing title="착장을 먼저 골라 주세요" href="/look" action="착장 고르기" />;
  if (!garment || garment.attrs.category !== look.attrs.category)
    return <Missing title="비교할 내 옷을 골라 주세요" href="/closet" action="내 옷 고르기" />;

  const rows = compare(look.attrs, garment.attrs, picked);
  const keep = rows.filter((r) => r.verdict === "same" || (r.verdict === "close" && !r.action && !r.note));
  const change = rows.filter((r) => !keep.includes(r) && r.verdict !== "unknown");
  const lead = change.find((r) => r.action)?.key;
  return (
    <div className="page">
      <Steps now={2} />
      <h1>{headline(rows)}</h1>
      <div className="verdict">
      <div className="versus">
        <figure><div className="board"><LookPicture look={look} /></div><figcaption>원하는 착장<span>{look.name}</span></figcaption></figure>
        <figure><div className="board"><GarmentPicture garment={garment} /></div><figcaption>내 옷<span>{garment.name}</span></figcaption></figure>
      </div>
      <div>
      <div className="groups">
        <Group title="달라요" rows={change} lead={lead} />
        <Group title="그대로 살릴 수 있어요" rows={keep} />
        <Group title="사진으로는 알기 어려워요" rows={rows.filter((r) => r.verdict === "unknown")} />
      </div>
      <div className="row">
        <button className={lead ? "btn ghost" : "btn"} disabled={saved} onClick={() => { add({ kind: "outfit", garment, look, status: "saved" }); setSaved(true); }}>
          {saved ? "코디를 저장했어요" : "코디 저장"}
        </button>
        <Link className="btn ghost" href="/closet">다른 옷으로 비교</Link>
      </div>
      <p className="aside">더 입기 어려운 옷인가요? <Link href="/recycle">받아 주는 곳 찾기</Link></p>
      </div>
      </div>
    </div>
  );
}
