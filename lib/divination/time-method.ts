import type { DivinationResult, YaoValue } from "./types";
import { yaoValuesToHexagram } from "./engine";

/**
 * 时间起卦（梅花易数规则）
 * 年数 mod 8 = 上卦, 月数 mod 8 = 下卦, 日数 mod 8 = 动爻
 * 年数：取农历年份（如2025年）
 * 月数：农历月份 (1-12)
 * 日数：农历日期 (1-30)
 */
export function performTimeDivination(date?: Date): DivinationResult {
  const now = date || new Date();

  // 简化：使用公历作为近似（实际应使用农历）
  const year = now.getFullYear();
  const month = now.getMonth() + 1; // 1-12
  const day = now.getDate();        // 1-31

  const upperTrigram = ((year - 1) % 8) + 1;
  const lowerTrigram = ((month - 1) % 8) + 1;
  const movingLine = (year + month + day) % 6;

  const trigramToBinary: Record<number, number[]> = {
    1: [1, 1, 1], 2: [0, 1, 1], 3: [1, 0, 1], 4: [0, 0, 1],
    5: [1, 1, 0], 6: [0, 1, 0], 7: [1, 0, 0], 8: [0, 0, 0],
  };

  const upper = trigramToBinary[upperTrigram];
  const lower = trigramToBinary[lowerTrigram];
  const lines = [...lower, ...upper];

  const yaoValues: YaoValue[] = lines.map((line, i) => {
    const movingPos = movingLine === 0 ? 5 : movingLine - 1;
    if (i === movingPos) return line === 1 ? 9 : 6;
    return line === 1 ? 7 : 8;
  });

  const { hexagramId, changedHexagramId, changingLines } =
    yaoValuesToHexagram(yaoValues);

  const timeInfo = `${year}年${month}月${day}日`;

  return {
    method: "time",
    hexagramId,
    changedHexagramId,
    changingLines,
    yaoValues,
    timeInfo,
  };
}
