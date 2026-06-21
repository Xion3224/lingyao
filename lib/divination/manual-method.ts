import type { DivinationResult, YaoValue } from "./types";
import { yaoValuesToHexagram } from "./engine";

/**
 * 手动起卦：用户选择六爻阴阳 + 指定动爻
 * @param lines 六爻阴阳 (true=阳, false=阴)，从下到上
 * @param changingLineIndices 动爻位置 (0-based, 从下往上)
 */
export function performManualDivination(
  lines: boolean[],
  changingLineIndices: number[]
): DivinationResult {
  if (lines.length !== 6) {
    throw new Error("手动起卦需要恰好 6 个爻");
  }

  const yaoValues: YaoValue[] = lines.map((isYang, i) => {
    if (changingLineIndices.includes(i)) {
      return isYang ? 9 : 6; // 动爻
    }
    return isYang ? 7 : 8;
  });

  const { hexagramId, changedHexagramId, changingLines } =
    yaoValuesToHexagram(yaoValues);

  return {
    method: "manual",
    hexagramId,
    changedHexagramId,
    changingLines,
    yaoValues,
  };
}
