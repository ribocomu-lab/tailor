export type Kind = "clothes" | "underwear" | "uniform";
export type Condition = "clean" | "worn" | "damaged";
export type Amount = "few" | "box" | "boxes";
export type Answer = { kind: Kind; condition: Condition; amount: Amount };

export type Place = {
  id: string;
  name: string;
  how: string;
  accepts: string;
  rejects: string;
  cost: string;
  url: string;
  verifiedAt: string;
};

const VERIFIED = "2026-12-20";

export const PLACES: Record<string, Place> = {
  beautiful: {
    id: "beautiful",
    name: "아름다운가게",
    how: "가까운 매장에 직접 가져가세요. 세 상자가 넘으면 수거를 신청할 수 있어요.",
    accepts: "깨끗한 성인·아동 의류",
    rejects: "손상된 옷, 교복·단체복, 입던 속옷",
    cost: "무료",
    url: "https://www.beautifulstore.org/intro-donation",
    verifiedAt: VERIFIED,
  },
  goodwill: {
    id: "goodwill",
    name: "굿윌스토어",
    how: "한 상자부터 전국 택배 수거를 신청할 수 있어요. 한두 벌은 기증센터에 가져가세요.",
    accepts: "티셔츠, 바지, 원피스, 재킷 등 상태가 좋은 옷",
    rejects: "손상되거나 오염된 옷, 유니폼, 사용한 속옷과 양말",
    cost: "무료",
    url: "https://goodwillstore.org/donation/donate_items.php",
    verifiedAt: VERIFIED,
  },
  otcan: {
    id: "otcan",
    name: "옷캔",
    how: "신청서를 쓰면 택배로 수거해요. 우체국 5호 상자, 15kg 이하를 권장해요.",
    accepts: "약한 보풀, 늘어남, 얼룩이 있는 옷과 속옷까지",
    rejects: "찢어지거나 심하게 훼손된 옷, 한복·교복·도복",
    cost: "상자당 운송비 기부금 10,000원",
    url: "https://otcan.org/godonation",
    verifiedAt: VERIFIED,
  },
};

export type Result = { places: Place[]; showBins: boolean; showOffice: boolean; message: string };

export function recommend(a: Answer): Result {
  const office = { places: [], showBins: false, showOffice: true };
  if (a.condition === "damaged") {
    return {
      ...office,
      message: "많이 상한 옷은 기부처에서 받지 않아요. 사는 곳의 구청에 배출 방법을 확인해 주세요.",
    };
  }
  if (a.kind === "uniform") {
    return { ...office, message: "교복과 단체복은 아래 기부처에서 받지 않아요. 학교 나눔 행사나 구청에 먼저 문의해 보세요." };
  }
  if (a.kind === "underwear") {
    return {
      places: a.amount === "few" ? [] : [PLACES.otcan],
      showBins: false,
      showOffice: true,
      message:
        a.amount === "few"
          ? "입던 속옷과 양말은 받는 곳이 적어요. 한 상자가 모이면 옷캔에 보낼 수 있어요."
          : "속옷은 옷캔에서 받아요. 사용한 양말은 보내기 전에 옷캔에 확인해 주세요.",
    };
  }
  if (a.condition === "worn") {
    return {
      places: a.amount === "few" ? [] : [PLACES.otcan],
      showBins: true,
      showOffice: false,
      message:
        a.amount === "few"
          ? "한두 벌은 가까운 의류수거함이 편해요. 한 상자가 모이면 옷캔에 보낼 수 있어요."
          : "약한 보풀이나 얼룩은 옷캔에서 받아요.",
    };
  }
  const places = a.amount === "few" ? [PLACES.beautiful, PLACES.goodwill] : [PLACES.goodwill, PLACES.beautiful, PLACES.otcan];
  return {
    places,
    showBins: true,
    showOffice: false,
    message: a.amount === "few" ? "한두 벌은 매장에 직접 가져가는 게 가장 빨라요." : "상자로 보낼 수 있는 곳이에요.",
  };
}
