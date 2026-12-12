import { usePrefs } from "../lib/prefs";

export type Mood = "idle" | "happy" | "sorry" | "think" | "rest";
const LABEL: Record<Mood, string> = { idle: "待機", happy: "押印成功", sorry: "お詫び", think: "思考中", rest: "休憩中" };

/** マスコット「ビズくん」。使用箇所は DESIGN.md の制限に従う(入力・照合画面では使わない)。 */
export function Mascot({ size = 96, mood = "idle" }: { size?: number; mood?: Mood }) {
  if (usePrefs().hideBiz) return null;
  return <img src={`/mascot/bizkun-${mood}.svg`} width={size} height={size} alt={`ビズくん(${LABEL[mood]})`} />;
}
