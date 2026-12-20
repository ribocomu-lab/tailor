"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AttributeEditor } from "@/components/attribute-editor";
import { Missing, Steps } from "@/components/chrome";
import { PhotoReader } from "@/components/photo-reader";
import { GarmentPicture } from "@/components/picture";
import { Uploader } from "@/components/uploader";
import { CATEGORIES, defaultsFor } from "@/lib/attributes";
import { CLOSET, type Garment } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function ClosetPage() {
  const { look, ready, set } = useStore();
  const [mine, setMine] = useState<Garment | null>(null);
  const router = useRouter();
  if (!ready) return <div className="page" aria-busy="true" />;
  if (!look) return <Missing title="착장을 먼저 골라 주세요" href="/look" action="착장 고르기" />;

  const category = look.attrs.category;
  const name = CATEGORIES.find((c) => c.value === category)!.label;
  const fits = CLOSET.filter((g) => g.attrs.category === category);
  const rest = CLOSET.filter((g) => g.attrs.category !== category);
  const choose = (g: Garment) => { set({ garment: g, reform: undefined }); router.push("/compare"); };

  if (mine) {
    const wrong = mine.attrs.category !== category;
    return (
      <div className="page">
        <Steps now={1} />
        <h1>내 옷은 어떤가요?</h1>
        <div className="split">
          <figure className="board"><GarmentPicture garment={mine} /></figure>
          <div className="panel">
            <label className="field"><span>옷 이름</span>
              <input value={mine.name} maxLength={24} onChange={(e) => setMine({ ...mine, name: e.target.value })} />
            </label>
            <PhotoReader key={mine.id} photo={mine.photo!} read={mine.read} onFound={(found) => {
              const f = found.find((x) => x.attrs.category === category) ?? found[0];
              setMine((m) => m && { ...m, attrs: f.attrs, lines: f.lines, read: true });
            }} />
            <AttributeEditor attrs={mine.attrs} onAttrs={(attrs) => setMine({ ...mine, attrs })} />
            {wrong && <p className="error" role="alert">착장은 {name}예요. 같은 종류의 옷을 골라야 비교할 수 있어요.</p>}
            <div className="row">
              <button className="btn" disabled={wrong || !mine.name.trim()} onClick={() => choose({ ...mine, name: mine.name.trim() })}>비교하기</button>
              <button className="btn ghost" onClick={() => setMine(null)}>다른 옷 고르기</button>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="page">
      <Steps now={1} />
      <h1>비슷한 {name}를 골라 주세요</h1>
      <Uploader title="내 옷 사진 올리기" hint="바닥에 펼쳐 놓고 위에서 똑바로 찍으면 기장을 더 정확하게 볼 수 있어요."
        onPhoto={(photo) => setMine({ id: crypto.randomUUID(), name: `내 ${name}`, photo, attrs: defaultsFor(category), sample: false })} />
      <h2>샘플 옷장</h2>
      {fits.length > 0 ? (
        <ul className="closet">
          {fits.map((g) => <li key={g.id}><button onClick={() => choose(g)}><GarmentPicture garment={g} /><span>{g.name}</span></button></li>)}
        </ul>
      ) : <p>샘플 옷장에는 {name}가 없어요. 사진을 올려 주세요.</p>}
      {fits.length > 0 && rest.length > 0 && <p className="hint">착장과 종류가 같은 옷만 보여 드려요.</p>}
    </div>
  );
}
