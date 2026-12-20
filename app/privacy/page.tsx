import type { Metadata } from "next";
export const metadata: Metadata = { title: "사진과 기록 처리" };
export default function Privacy() {
  return (
    <article className="page read">
      <h1>사진과 기록은<br />이 기기에 저장해요</h1>
      <p className="lead">동의하고 사진 읽기를 누르기 전에는 사진이 기기 밖으로 나가지 않아요.</p>
      <h2>사진</h2><p>올린 사진은 브라우저 안에서 크기를 줄여 이 기기에 저장해요. 이때 촬영 위치 같은 부가 정보는 빠져요.</p>
      <h2>치수와 기록</h2><p>총장, 무릎까지 길이, 저장한 코디와 요청문도 이 기기에만 저장해요. 내 기록에서 한 번에 지울 수 있어요.</p>
      <h2>외부 페이지</h2><p>수선처, 기부처, 지도, 구청 버튼을 누르면 해당 사이트가 새 탭으로 열려요. 그 뒤의 정보 처리는 각 사이트의 방침을 따라요.</p>
      <h2>AI로 사진 읽기</h2>
      <p>동의하고 사진 읽기를 누르면 그 사진을 Anthropic의 Claude AI로 보내 옷의 길이, 폭, 색, 소재를 읽어요. Tailor 서버는 사진을 전달만 하고 저장하지 않아요. Anthropic에서의 보관과 처리는 <a href="https://www.anthropic.com/legal/commercial-terms" target="_blank" rel="noreferrer">Anthropic 약관</a>을 따라요.</p>
      <p>한 번 동의하면 다음에 올리는 사진도 바로 읽어요. 내 기록에서 기록을 모두 지우면 동의도 함께 취소돼요. 동의하지 않아도 특징을 직접 골라 모든 기능을 쓸 수 있어요.</p>
    </article>
  );
}
