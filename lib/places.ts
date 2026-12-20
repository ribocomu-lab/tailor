/** District office sites, where disposal rules for badly damaged clothes are confirmed. */
export const DISTRICTS: { name: string; url: string }[] = [
  ["강남구", "www.gangnam.go.kr"], ["강동구", "www.gangdong.go.kr"], ["강북구", "www.gangbuk.go.kr"],
  ["강서구", "www.gangseo.seoul.kr"], ["관악구", "www.gwanak.go.kr"], ["광진구", "www.gwangjin.go.kr"],
  ["구로구", "www.guro.go.kr"], ["금천구", "www.geumcheon.go.kr"], ["노원구", "www.nowon.kr"],
  ["도봉구", "www.dobong.go.kr"], ["동대문구", "www.ddm.go.kr"], ["동작구", "www.dongjak.go.kr"],
  ["마포구", "www.mapo.go.kr"], ["서대문구", "www.sdm.go.kr"], ["서초구", "www.seocho.go.kr"],
  ["성동구", "www.sd.go.kr"], ["성북구", "www.sb.go.kr"], ["송파구", "www.songpa.go.kr"],
  ["양천구", "www.yangcheon.go.kr"], ["영등포구", "www.ydp.go.kr"], ["용산구", "www.yongsan.go.kr"],
  ["은평구", "www.ep.go.kr"], ["종로구", "www.jongno.go.kr"], ["중구", "www.junggu.seoul.kr"],
  ["중랑구", "www.jungnang.go.kr"],
].map(([name, host]) => ({ name, url: `https://${host}` }));

/** 전국의류수거함표준데이터 (data.go.kr 15139214), 성북구 일부, 기준일 2026-11-06 */
export const BINS = {
  district: "성북구",
  asOf: "2026-11-06",
  office: "성북구청",
  tel: "02-2241-4412",
  source: "https://www.data.go.kr/data/15139214/standard.do",
  items: [
    { address: "화랑로 310", spot: "CCTV 비상벨 옆" },
    { address: "한천로66길 203", spot: "석관동 미리내도서관, 가로등 옆" },
    { address: "한천로76다길 4-10", spot: "중앙하이츠, 전봇대 옆" },
    { address: "화랑로 167", spot: "세븐일레븐 맞은편" },
    { address: "화랑로18가길 11-8", spot: "전봇대 앞" },
    { address: "화랑로18길 74", spot: "큰나무어린이집 맞은편" },
    { address: "화랑로22길 47-4", spot: "CCTV 비상벨 옆" },
    { address: "화랑로 180", spot: "기아오토큐, 전봇대 옆" },
    { address: "한천로81길 23", spot: "" },
    { address: "돌곶이로22가길 7", spot: "메이트코리아 근처" },
    { address: "돌곶이로9나길 12", spot: "" },
    { address: "한천로69길 10-2", spot: "로뎀나무어닝 근처" },
    { address: "숭인로2길 84", spot: "도로표지판 옆" },
  ],
};
