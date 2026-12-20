/** Horizontal guide lines, each a fraction of the image height. */
export type Lines = { waist: number; crotch: number; hem: number };

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** The hem may not rise into the crotch nor drop below the original hem. */
export function clampCut(cut: number, l: Lines) {
  const min = l.crotch + (l.hem - l.waist) * 0.04;
  return clamp(cut, min, l.hem);
}
export function cutToCm(cut: number, l: Lines, totalCm: number) {
  return ((cut - l.waist) / (l.hem - l.waist)) * totalCm;
}
export function cmToCut(cm: number, l: Lines, totalCm: number) {
  return clampCut(l.waist + (cm / totalCm) * (l.hem - l.waist), l);
}
export function shortenedRatio(cut: number, l: Lines) {
  return (l.hem - cut) / (l.hem - l.waist);
}

export const PRESETS = [
  { value: "above_knee", label: "무릎 위", offset: -5 },
  { value: "knee", label: "무릎", offset: 0 },
  { value: "below_knee", label: "무릎 아래", offset: 5 },
  { value: "calf", label: "종아리", offset: 15 },
] as const;

export function presetLabel(cm: number, kneeCm: number) {
  return PRESETS.find((p) => Math.abs(kneeCm + p.offset - cm) < 1.5)?.label;
}

type RequestInput = {
  name: string;
  keepWidth: boolean;
  totalCm?: number;
  targetCm?: number;
  ratio: number;
  position?: string;
};
const POSITION: Record<string, string> = {
  "무릎 위": "무릎 위로 올라오도록",
  무릎: "무릎에 오도록",
  "무릎 아래": "무릎 바로 아래에 오도록",
  종아리: "종아리 중간에 오도록",
};
export function requestText(i: RequestInput) {
  const where = i.position ? `밑단이 ${POSITION[i.position]} 줄여 주세요.` : "밑단을 줄여 주세요.";
  const lines = [
    `${i.name} 기장 수선을 희망합니다.`,
    i.keepWidth ? `현재 바지 폭은 유지하고, ${where}` : where,
  ];
  if (i.totalCm && i.targetCm) {
    lines.push(`총장은 현재 ${Math.round(i.totalCm)}cm에서 ${Math.round(i.targetCm)}cm로 희망합니다.`);
  } else {
    lines.push("정확한 총장은 입어 보고 정하고 싶습니다.");
  }
  lines.push("자르기 전에 착용해서 최종 길이를 확인하고 싶습니다.");
  return lines.join("\n");
}
