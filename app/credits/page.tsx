import type { Metadata } from "next";
import { Cutout } from "@/components/picture";
import { PICTURES, type PictureId } from "@/lib/data";
export const metadata: Metadata = { title: "사진 출처" };
export default function Credits() {
  return (
    <div className="page">
      <h1>사진 출처</h1>
      <p>자유 이용 라이선스로 공개된 사진과 AI로 만든 이미지를 함께 써요. 공개 사진은 배경을 지우고 크기를 줄였어요. CC BY-SA 사진을 고친 파일은 같은 라이선스로 이용할 수 있어요.</p>
      <ul className="credits">
        {(Object.keys(PICTURES) as PictureId[]).map((id) => {
          const p = PICTURES[id];
          return <li key={id}><Cutout id={id} /><div>{p.source ? <a href={p.source} target="_blank" rel="noreferrer">{p.title}</a> : <span>{p.title}</span>}<p>{p.author}<br />{p.license}</p></div></li>;
        })}
      </ul>
    </div>
  );
}
