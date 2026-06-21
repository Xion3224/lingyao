import type { DivinationResult, YaoValue } from "./types";
import { yaoValuesToHexagram } from "./engine";

/**
 * 数字起卦（梅花易数规则）
 * - 第一个数字 mod 8 = 上卦 (1=乾,2=兑,3=离,4=震,5=巽,6=坎,7=艮,0=坤)
 * - 第二个数字 mod 8 = 下卦
 * - 两数之和 mod 6 = 动爻 (0=第6爻)
 */
export function performNumberDivination(
  num1: number,
  num2: number
): DivinationResult {
  const upperTrigram = ((num1 - 1) % 8) + 1; // 1-8
  const lowerTrigram = ((num2 - 1) % 8) + 1; // 1-8
  const movingLine = (num1 + num2) % 6;       // 0-5, 0=第6爻

  // 八卦序号映射：1乾2兑3离4震5巽6坎7艮8坤
  const trigramToBinary: Record<number, number[]> = {
    1: [1, 1, 1], // 乾 ☰
    2: [0, 1, 1], // 兑 ☱
    3: [1, 0, 1], // 离 ☲
    4: [0, 0, 1], // 震 ☳
    5: [1, 1, 0], // 巽 ☴
    6: [0, 1, 0], // 坎 ☵
    7: [1, 0, 0], // 艮 ☶
    8: [0, 0, 0], // 坤 ☷
  };

  const upper = trigramToBinary[upperTrigram];
  const lower = trigramToBinary[lowerTrigram];

  // 六爻：下卦三爻 + 上卦三爻 (从下到上)
  const lines = [...lower, ...upper]; // [下初,下中,下上,上初,上中,上上]

  // 构建 yaoValues：阳爻=7(少阳), 阴爻=8(少阴)
  // 动爻位置改为 9(老阳) 或 6(老阴)
  const yaoValues: YaoValue[] = lines.map((line, i) => {
    const pos = i; // 0-based from bottom
    const movingPos = movingLine === 0 ? 5 : movingLine - 1; // 0-based
    if (pos === movingPos) {
      return line === 1 ? 9 : 6; // 动爻
    }
    return line === 1 ? 7 : 8;
  });

  const { hexagramId, changedHexagramId, changingLines } =
    yaoValuesToHexagram(yaoValues);

  return {
    method: "number",
    hexagramId,
    changedHexagramId,
    changingLines,
    yaoValues,
    numbers: [num1, num2],
  };
}
