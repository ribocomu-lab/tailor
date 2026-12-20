"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AttributeEditor } from "@/components/attribute-editor";
import { Steps } from "@/components/chrome";
import { PhotoReader } from "@/components/photo-reader";
import { LookPicture } from "@/components/picture";
import { Uploader } from "@/components/uploader";
import type { Found } from "@/lib/analysis";
import { ATTR_KEYS, CATEGORIES, defaultsFor } from "@/lib/attributes";
import { LOOKS } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function LookPage() {
  const { look, picked, garment, set } = useStore();
  const [found, setFound] = useState<Found[]>([]);
  const router = useRouter();
  const same = garment && look && garment.attrs.category === look.attrs.category;
  return (
    <div className="page">
      <Steps now={0} />
      <h1>어떤 착장을 입고 싶어요?</h1>
      {!look ? (
        <div className="pick">
          <Uploader title="착장 사진 올리기" hint="끌어다 놓거나 붙여 넣어도 돼요. 얼굴은 잘라내도 괜찮아요."
            onPhoto={(photo) => { setFound([]); set({ look: { id: "photo", name: "내가 올린 착장", photo, attrs: defaultsFor("pants"), sample: false }, picked: [...ATTR_KEYS] }); }} />
          <h2>샘플 착장으로 해 보기</h2>
          <ul className="looks">
            {LOOKS.map((l) => (
              <li key={l.id}>
                <button onClick={() => set({ look: l, picked: [...ATTR_KEYS] })}><LookPicture look={l} /><span>{l.name}</span></button>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="split">
          <figure className="board"><LookPicture look={look} /></figure>
          <div className="panel">
            <h2>어떤 점이 마음에 들었나요?</h2>
            {look.photo ? (
              <PhotoReader key={look.photo} photo={look.photo} read={look.read}
                onFound={(f) => { setFound(f); set({ look: { ...look, attrs: f[0].attrs, read: true } }); }} />
            ) : <p>샘플에 적어 둔 특징이에요. 다르게 보이면 바꿔 주세요.</p>}
            {found.length > 1 && (
              <fieldset>
                <legend>어떤 옷을 따라 입을까요?</legend>
                <div className="choices">
                  {found.map((f, i) => (
                    <label key={i}><input type="radio" name="garment" defaultChecked={i === 0} onChange={() => set({ look: { ...look, attrs: f.attrs } })} />
                      <span>{CATEGORIES.find((c) => c.value === f.attrs.category)!.label}</span></label>
                  ))}
                </div>
              </fieldset>
            )}
            <AttributeEditor attrs={look.attrs} onAttrs={(attrs) => set({ look: { ...look, attrs } })} picked={picked} onPicked={(p) => set({ picked: p })} />
            <div className="row">
              <button className="btn" disabled={picked.length === 0} onClick={() => router.push(same ? "/compare" : "/closet")}>
                {same ? "내 옷과 비교하기" : "내 옷 고르기"}
              </button>
              <button className="btn ghost" onClick={() => set({ look: undefined })}>다른 착장 고르기</button>
            </div>
            {picked.length === 0 && <p className="hint">마음에 드는 특징을 하나 이상 골라 주세요.</p>}
          </div>
        </div>
      )}
    </div>
  );
}
