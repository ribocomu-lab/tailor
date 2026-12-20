import type { Metadata } from "next";
import Link from "next/link";
import { Cutout } from "@/components/picture";

export const metadata: Metadata = { title: "서비스 설명" };

const WALK = [
  { img: "look", title: "착장을 고르고 마음에 든 점을 표시해요", body: "저장해 둔 사진을 올리거나 샘플 착장을 골라요. 올린 사진은 동의하면 AI가 특징을 읽어 줘요. 길이, 폭, 색, 소재 가운데 마음에 든 특징만 남기면 그 기준으로 비교해요." },
  { img: "closet", title: "옷장에서 비슷한 옷을 꺼내요", body: "착장과 같은 종류의 옷을 골라요. 내 옷을 바닥에 펼쳐 놓고 찍은 사진을 올려도 돼요." },
  { img: "compare", title: "무엇이 다른지 확인해요", body: "달라요, 그대로 살릴 수 있어요, 사진으로는 알기 어려워요로 나눠 보여 줘요. 점수를 매기지 않고, 고칠 수 있는 차이에만 다음 할 일을 붙여요." },
  { img: "reform", title: "리본을 끌어 기장을 정해요", body: "리본을 움직이면 바지 사진이 그 자리에서 잘려 보여요. 총장과 무릎까지 길이를 넣으면 cm로, 넣지 않으면 비율로 알려 줘요." },
  { img: "request", title: "요청문을 복사해 수선처에 보여 줘요", body: "정한 길이가 문장으로 정리돼요. 가까운 수선집은 지도에서 찾고, 집에서 맡길 수 있는 곳은 요금과 접수 방법을 볼 수 있어요." },
];
const PHONES = [
  { img: "m-home", text: "홈에서 기장 조절을 바로 해 볼 수 있어요" },
  { img: "m-compare", text: "비교 결과와 다음 할 일" },
  { img: "m-reform", text: "손가락으로 끌어 정하는 밑단" },
  { img: "m-recycle", text: "옷 상태에 따라 달라지는 안내" },
];

function Shot({ name, w, h, alt }: { name: string; w: number; h: number; alt: string }) {
  return <img src={`/about/${name}.webp`} width={w} height={h} alt={alt} loading="lazy" />;
}

export default function About() {
  return (
    <div className="story">
      <h1>새로 사기 전에, 가진 옷을 고쳐 보는 서비스예요</h1>
      <p className="lead">Tailor는 입고 싶은 착장과 이미 가진 옷을 비교해 다른 부분을 찾고, 수선처에 보여 줄 요청문까지 만들어 줍니다. 고쳐 입기 어려운 옷은 받아 주는 곳으로 안내합니다.</p>

      <section>
        <h2>이런 순간을 위해 만들었어요</h2>
        <p>마음에 드는 착장을 저장해 두고 비슷한 옷을 새로 사려다 보면, 옷장에 거의 같은 옷이 있을 때가 있어요. 다른 건 기장이나 폭뿐인데 어디를 얼마나 고쳐야 하는지, 수선처에 뭐라고 말해야 하는지 몰라서 그냥 새로 사게 돼요.</p>
        <p>예를 들어 무릎 아래까지 오는 검정 버뮤다팬츠가 갖고 싶은데, 옷장에 총장 100cm짜리 검정 와이드 슬랙스가 있다면 62cm로 줄이는 것만으로 비슷하게 입을 수 있어요.</p>
      </section>

      <section>
        <h2>끝나면 손에 남는 것</h2>
        <dl className="facts">
          <dt>비교 결과</dt><dd>착장과 내 옷에서 같은 점, 다른 점, 사진으로 알기 어려운 점</dd>
          <dt>기장 미리보기</dt><dd>내 바지 사진 위에서 정한 예상 길이와 총장</dd>
          <dt>수선 요청문</dt><dd>수선처에 그대로 보여 주거나 앱 요청란에 붙여 넣을 수 있는 글</dd>
          <dt>맡길 곳</dt><dd>지역별 수선집 지도 검색, 집에서 맡기는 세탁·수선 서비스의 요금과 방법</dd>
          <dt>보낼 곳</dt><dd>옷 종류, 상태, 양에 맞는 기부처와 의류수거함, 구청 안내</dd>
        </dl>
      </section>

      <section>
        <h2>이용 순서와 실제 화면</h2>
        <ol className="walk">
          {WALK.map((s) => <li key={s.img}><div><h3>{s.title}</h3><p>{s.body}</p></div><Shot name={s.img} w={1280} h={800} alt={`${s.title} 화면`} /></li>)}
        </ol>
      </section>

      <section>
        <h2>휴대폰에서는 이렇게 보여요</h2>
        <div className="phones">
          {PHONES.map((p) => <figure key={p.img}><Shot name={p.img} w={780} h={1688} alt={p.text} /><figcaption>{p.text}</figcaption></figure>)}
        </div>
      </section>

      <section>
        <h2>화면마다 하는 일</h2>
        <div className="scroll"><table>
          <thead><tr><th>화면</th><th>할 수 있는 일</th><th>주소</th></tr></thead>
          <tbody>
            <tr><td>재현하기</td><td>착장 고르기, 내 옷 고르기, 비교, 기장 정하기, 요청문 만들기</td><td><Link href="/look">/look</Link></td></tr>
            <tr><td>리폼 가이드</td><td>기장 줄이기·늘리기, 폭 줄이기의 순서와 맡겨야 할 때</td><td><Link href="/guide">/guide</Link></td></tr>
            <tr><td>재활용</td><td>옷 종류, 상태, 양, 지역을 골라 보낼 곳 찾기</td><td><Link href="/recycle">/recycle</Link></td></tr>
            <tr><td>내 기록</td><td>저장한 코디, 수선 예정, 모아둔 옷을 보고 상태 바꾸기</td><td><Link href="/my">/my</Link></td></tr>
          </tbody>
        </table></div>
      </section>

      <section>
        <h2>판단하는 기준</h2>
        <dl className="facts">
          <dt>길이와 폭</dt><dd>내 옷이 더 길거나 넓을 때만 줄이는 방법을 권해요. 더 짧은 바지는 밑단 안쪽 원단을 먼저 확인하도록 안내해요.</dd>
          <dt>색과 소재</dt><dd>수선으로 바꾸기 어려운 부분이라고 알려요. 다른 옷과 비교할 수 있게 해요.</dd>
          <dt>예상 길이</dt><dd>사진 위의 허리선과 밑단선 사이 비율로 계산해요. 사진 각도에 따라 차이가 날 수 있어 실제 길이는 입어 보고 확인해야 해요.</dd>
          <dt>많이 상한 옷</dt><dd>기부처에 보내지 않고 사는 곳의 구청으로 연결해요.</dd>
          <dt>외부 정보</dt><dd>공식 페이지에서 확인한 내용만 쓰고 확인한 날짜를 함께 적어요. 확인하지 못한 요금은 ‘앱에서 확인’으로 표시해요.</dd>
        </dl>
      </section>

      <section>
        <h2>역할별로 보면</h2>
        <dl className="facts">
          <dt>옷을 고치려는 사람</dt><dd><Link href="/look">착장 고르기</Link>에서 시작해요. 사진이 없으면 샘플로 전체 순서를 볼 수 있어요.</dd>
          <dt>옷을 보내려는 사람</dt><dd><Link href="/recycle">재활용</Link>에서 상태와 양을 고르면 돼요.</dd>
          <dt>수선처</dt><dd>손님이 가져온 요청문에서 옷 이름, 현재 총장, 희망 총장, 유지할 부분을 확인할 수 있어요.</dd>
          <dt>운영자</dt><dd>기부처 기준, 수선 요금, 구청 주소, 수거함 목록을 주기적으로 다시 확인하고 날짜를 고쳐요.</dd>
        </dl>
      </section>

      <section>
        <h2>지금 되는 것과 준비하는 것</h2>
        <div className="scroll"><table>
          <thead><tr><th>지금 돼요</th><th>준비하고 있어요</th></tr></thead>
          <tbody>
            <tr><td>AI로 사진을 읽거나 특징을 직접 골라 비교하기</td><td>옷의 손상 정도 읽기</td></tr>
            <tr><td>바지 기장 미리보기</td><td>치마와 소매 미리보기</td></tr>
            <tr><td>서울 25개 구청 연결, 성북구 수거함 13곳</td><td>다른 지역 수거함 목록</td></tr>
            <tr><td>이 기기에 기록 저장</td><td>여러 기기에서 이어 보기</td></tr>
          </tbody>
        </table></div>
      </section>

      <section>
        <h2>사진과 기록은 기기에 저장해요</h2>
        <p>AI로 읽기에 동의한 사진만 분석을 위해 Claude AI로 보내고, Tailor 서버에는 저장하지 않아요. 기록은 이 브라우저에만 남고, 내 기록에서 한 번에 지울 수 있어요. 자세한 내용은 <Link href="/privacy">사진과 기록 처리</Link>에 있어요.</p>
      </section>

      <section className="last" style={{ paddingInline: 0, paddingBottom: 0 }}>
        <Cutout id="blazer" style={{ maxHeight: 420, width: "auto", justifySelf: "center" }} />
        <div><h2>옷장에서 한 벌만<br />꺼내 보세요</h2><Link className="btn light" href="/look">착장 고르기</Link></div>
      </section>
    </div>
  );
}
