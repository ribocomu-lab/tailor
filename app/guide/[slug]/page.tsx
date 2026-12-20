import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES } from "@/lib/guides";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => GUIDES.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: GUIDES.find((g) => g.slug === slug)?.title };
}
export default async function GuideDetail({ params }: Props) {
  const { slug } = await params;
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) notFound();
  return (
    <article className="page read">
      <Link className="text-link" href="/guide">리폼 가이드</Link>
      <h1>{g.title}</h1>
      <p className="lead">{g.summary}</p>
      <h2>준비물</h2><p>{g.tools.join(", ")}</p>
      <h2>시작하기 전에</h2><ul>{g.before.map((b) => <li key={b}>{b}</li>)}</ul>
      <h2>순서</h2>
      <ol className="how">{g.steps.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.body}</p></li>)}</ol>
      <h2>이럴 땐 수선처에 맡기세요</h2><ul>{g.leaveIt.map((b) => <li key={b}>{b}</li>)}</ul>
      {g.price && <><h2>참고 요금</h2><p>{g.price}</p></>}
      <p className="hint">일반적인 방법을 정리한 글이에요. 옷의 원단과 봉제에 따라 달라질 수 있어요.</p>
    </article>
  );
}
