"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { HemTool } from "@/components/hem-tool";
import { Burst, Cap, SewingButton, Stars, Sticker, TapeBand, Wordmark } from "@/components/decor";
import { Collage } from "@/components/picture";
import { Toy } from "@/components/toy";
import { ATTR_KEYS } from "@/lib/attributes";
import { CLOSET, LOOKS, SLACKS_LINES, type Garment } from "@/lib/data";
import { cmToCut } from "@/lib/hem";
import { useStore } from "@/lib/store";

const slacks = CLOSET[0];
const STEPS = [
  { picture: "blazer", title: "착장 고르기", text: "저장해 둔 사진을 올리거나 샘플을 골라요." },
  { picture: "jeans", title: "내 옷 꺼내기", text: "비슷한 옷을 옷장에서 찾아 찍어요." },
  { picture: "white-shirt", title: "다른 점 보기", text: "길이, 폭, 색, 소재를 나란히 비교해요." },
  { picture: "thread-wine", title: "수선 맡기기", text: "정리된 요청문을 수선처에 보여 줘요." },
] as const;

export default function Home() {
  const [cut, setCut] = useState(SLACKS_LINES.hem);
  const touched = useRef(false);
  const drag = useCallback((c: number) => { touched.current = true; setCut(c); }, []);

  // When the tool scrolls into view the hem rises once from 100cm to 70cm, which shows what the ribbon does.
  useEffect(() => {
    const from = SLACKS_LINES.hem, to = cmToCut(70, SLACKS_LINES, 100);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setCut(to); return; }
    let frame = 0, start = 0;
    const tick = (now: number) => {
      if (touched.current) return;
      start ||= now;
      const t = Math.min(1, Math.max(0, (now - start - 450) / 1100));
      setCut(from + (to - from) * (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    seen.observe(document.querySelector(".try-tool")!);
    return () => { seen.disconnect(); cancelAnimationFrame(frame); };
  }, []);
  const { set, ready, look, garment } = useStore();
  const router = useRouter();

  function sample() {
    set({ look: LOOKS[0], picked: [...ATTR_KEYS], garment: slacks, reform: undefined });
    router.push("/compare");
  }
  function wear(g: Garment) {
    set({ garment: g, reform: undefined });
    router.push("/look");
  }

  return (
    <>
      <section className="hero">
        <div className="hero-mark">
          <Wordmark />
          <Burst className="h-burst" />
          <Toy id="argyle-cardigan" className="h-knit" />
          <Toy id="cream-bag" className="h-bag" />
          <Toy id="scissors" className="h-scissors" />
          <Toy id="mary-janes-black" className="h-shoes" />
          <Toy id="pink-bow" className="h-bow" />
          <Toy id="thread-pink" className="h-thread" />
          <SewingButton className="h-b1" /><SewingButton className="h-b2" /><SewingButton className="h-b3" />
          <Cap className="h-cap">스티커를<br />끌어 봐요</Cap>
        </div>
        <h1>사고 싶은 그 옷<br />내 옷으로 만들어요</h1>
        <div className="hero-foot">
          <p>저장해 둔 착장과 옷장 속 옷을 비교하고, 다른 부분만 고쳐 입어요.</p>
          <button className="text-link" onClick={sample}>샘플로 먼저 보기</button>
          {ready && look && garment && <Link className="text-link" href="/compare">하던 비교 이어서 하기</Link>}
        </div>
        <Link className="bar" href="/look"><i /><span>착장 고르기</span><i /></Link>
      </section>

      <section className="try">
        <Stars className="try-stars" />
        <div className="try-copy">
          <h2>(리본을<br />끌어 보세요)</h2>
          <p>바지 밑단이 어디까지 올라오는지 눈으로 보고 정해요. 몇 cm를 줄일지는 옆의 줄자가 알려 줘요.</p>
          <Sticker id="tape" className="try-tape" />
        </div>
        <div className="try-tool">
          <HemTool garment={slacks} lines={SLACKS_LINES} cut={cut} onCut={drag} totalCm={100} eager />
        </div>
        <div className="try-side">
          <Sticker id="navy-cardigan" /><Sticker id="tie" /><SewingButton />
        </div>
      </section>

      <TapeBand />

      <section className="case">
        <div className="case-photo">
          <div className="print"><Collage pieces={LOOKS[0].pieces!} label="무릎 아래 길이의 버뮤다팬츠 착장 예시" /></div>
          <Burst /><Cap>38cm만<br />줄이면 돼요</Cap>
        </div>
        <div className="case-copy">
          <h2>다른 건<br />기장뿐이에요</h2>
          <p>옷장 속 검정 와이드 슬랙스와 저장해 둔 버뮤다팬츠. 색과 폭은 같고 길이만 달라요. 그러면 바지를 새로 살 이유가 하나 줄어요.</p>
          <blockquote>
            검정 와이드 슬랙스 기장 수선을 희망합니다. 현재 바지 폭은 유지하고, 밑단이 무릎 바로 아래에 오도록 줄여 주세요.
          </blockquote>
          <p>이런 요청문을 대신 써 드려요. 복사해서 수선처에 보여 주면 돼요.</p>
          <button className="btn light" onClick={sample}>이 사례 따라 해 보기</button>
        </div>
      </section>

      <section className="path" aria-labelledby="path-title">
        <Stars className="path-stars" />
        <h2 id="path-title">고쳐 입기까지 네 번이면 돼요</h2>
        <div className="path-in">
          <svg className="thread wide" viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true">
            <path pathLength="1" d="M-20 120C140 10 330 60 270 230S60 470 250 540 520 420 520 270 640 60 760 130 800 420 700 500 900 600 980 400 900 140 1060 90 1180 200 1230 260" />
          </svg>
          <svg className="thread tall" viewBox="0 0 300 1200" preserveAspectRatio="none" aria-hidden="true">
            <path pathLength="1" d="M300 20C80 40 20 160 120 260S310 400 220 520 0 660 90 800 320 920 200 1060 60 1180 20 1200" />
          </svg>
          <ol>
            {STEPS.map((s) => (
              <li key={s.title}><Burst /><Sticker id={s.picture} /><h3><span>{s.title}</span></h3><p>{s.text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="rail-wrap" aria-labelledby="rail-title">
        <div className="head">
          <h2 id="rail-title">(옷장에서 한 벌 꺼내 보세요)</h2>
          <p>사진이 없어도 샘플 옷으로 바로 해 볼 수 있어요.</p>
        </div>
        <ul className="rail">
          {CLOSET.map((g) => (
            <li key={g.id}><button onClick={() => wear(g)}><Sticker id={g.picture!} /><span>{g.name}</span></button></li>
          ))}
        </ul>
      </section>

      <section className="last">
        <svg className="blob" viewBox="0 0 1200 500" preserveAspectRatio="none" aria-hidden="true"><path d="M1200 0H520C430 40 560 110 480 170S300 180 330 270 520 300 560 370 470 470 600 500H1200Z" /></svg>
        <div>
          <h2>더는 입기<br />어려운 옷이 있나요?</h2>
          <p>옷 상태와 양을 고르면 받아 주는 곳을 알려 드려요. 많이 상한 옷은 구청으로 연결해요.</p>
          <Link className="btn ice" href="/recycle">받아 주는 곳 찾기</Link>
        </div>
        <div className="last-pile"><Sticker id="stripe-cardigan" /><Sticker id="jeans" /><Sticker id="white-tee" /><Burst /></div>
      </section>
    </>
  );
}
