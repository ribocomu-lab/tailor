"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SewingButton, Wordmark } from "@/components/decor";
import { useStore } from "@/lib/store";

const NAV = [
  { href: "/look", label: "재현하기", also: ["/closet", "/compare", "/reform"] },
  { href: "/guide", label: "리폼 가이드", also: [] },
  { href: "/recycle", label: "재활용", also: [] },
  { href: "/my", label: "내 기록", also: [] },
];

export function Header() {
  const path = usePathname();
  const { saveFailed } = useStore();
  return (
    <>
      <a className="skip" href="#main">본문으로 건너뛰기</a>
      <header className="top">
        <Link href="/" className="label" aria-label="Tailor 홈"><Wordmark /></Link>
        <nav aria-label="주 메뉴">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={[n.href, ...n.also].some((h) => path.startsWith(h)) ? "page" : undefined}>{n.label}</Link>
          ))}
        </nav>
        <Link href="/about" className="about" aria-current={path === "/about" ? "page" : undefined}>서비스 설명</Link>
      </header>
      {saveFailed && <p className="notice" role="status">이 브라우저에 기록을 저장하지 못했어요. 창을 닫으면 지금 작업이 사라져요.</p>}
    </>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <Wordmark />
      <div className="foot-in">
        <p>이미 가진 옷을 고쳐 다시 입도록 돕는 서비스예요.<br />외부 기관의 요금과 접수 기준은 2026년 12월 20일에 확인했어요.</p>
        <nav aria-label="안내">
          <Link href="/about">서비스 설명</Link>
          <Link href="/privacy">사진과 기록 처리</Link>
          <Link href="/credits">사진 출처</Link>
        </nav>
      </div>
    </footer>
  );
}

const STEPS = [
  { href: "/look", label: "착장" }, { href: "/closet", label: "내 옷" }, { href: "/compare", label: "비교" },
  { href: "/reform", label: "리폼" }, { href: "/reform/request", label: "수선처" },
];
export function Steps({ now }: { now: number }) {
  return (
    <ol className="steps" aria-label="진행 단계">
      {STEPS.map((s, i) => (
        <li key={s.href} data-state={i < now ? "done" : i === now ? "now" : "next"} aria-current={i === now ? "step" : undefined}>
          {i < now ? <Link href={s.href}>{s.label}</Link> : <span>{s.label}</span>}
        </li>
      ))}
    </ol>
  );
}

/** Shown when a step is opened without the choice it depends on. */
export function Missing({ title, href, action }: { title: string; href: string; action: string }) {
  return (
    <section className="empty">
      <SewingButton />
      <h1>{title}</h1>
      <Link className="btn" href={href}>{action}</Link>
    </section>
  );
}
