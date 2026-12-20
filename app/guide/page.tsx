import type { Metadata } from "next";
import Link from "next/link";
import { Sticker } from "@/components/decor";
import { GUIDES } from "@/lib/guides";
export const metadata: Metadata = { title: "리폼 가이드" };

export default function GuidePage() {
  return (
    <div className="page">
      <div className="guide-top">
        <div><h1>고쳐 입기 전에<br />알아 두면 좋아요</h1><p>직접 할 수 있는 일과 맡기는 게 나은 일을 나눠 두었어요.</p></div>
        <Sticker id="thread-pink" eager /><Sticker id="scissors" eager />
      </div>
      <ul className="guides">
        {GUIDES.map((g) => (
          <li key={g.slug}><Link href={`/guide/${g.slug}`}><h2>{g.title}</h2><p>{g.summary}</p><span>{g.level}</span></Link></li>
        ))}
      </ul>
    </div>
  );
}
