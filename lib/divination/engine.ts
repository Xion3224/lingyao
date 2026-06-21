import type { YaoValue, DivinationResult } from "./types";
import { HEXAGRAMS } from "../data/hexagrams";

/**
 * 将六爻值转换为本卦和变卦
 * 6/9 为动爻（老阴变阳，老阳变阴）
 * 7/8 为静爻
 */
export function yaoValuesToHexagram(yaoValues: YaoValue[]): {
  hexagramId: number;
  changedHexagramId: number | null;
  changingLines: number[];
} {
  // 本卦阴阳 (从下到上)
  const originalLines: ("阳" | "阴")[] = yaoValues.map((v) =>
    v === 7 || v === 9 ? "阳" : "阴"
  );

  // 动爻位置 (0-based)
  const changingLines: number[] = [];
  yaoValues.forEach((v, i) => {
    if (v === 6 || v === 9) changingLines.push(i);
  });

  // 查找本卦
  const hexagramId = findHexagramId(originalLines);
  if (hexagramId === -1) {
    throw new Error(`无法匹配卦象: ${JSON.stringify(originalLines)}`);
  }

  // 变卦：动爻阴阳反转
  let changedHexagramId: number | null = null;
  if (changingLines.length > 0) {
    const changedLines: ("阳" | "阴")[] = [...originalLines];
    changingLines.forEach((i) => {
      changedLines[i] = changedLines[i] === "阳" ? "阴" : "阳";
    });
    changedHexagramId = findHexagramId(changedLines);
  }

  return { hexagramId, changedHexagramId, changingLines };
}

/** 根据六爻阴阳查找卦象 ID */
function findHexagramId(lines: ("阳" | "阴")[]): number {
  const hex = HEXAGRAMS.find((h) => {
    if (h.lines.length !== 6) return false;
    return h.lines.every((l, i) => l === lines[i]);
  });
  return hex ? hex.id : -1;
}

/** 获取起卦结果的中文描述 */
export function getMethodLabel(method: DivinationResult["method"]): string {
  switch (method) {
    case "coin": return "金钱卦";
    case "number": return "数字起卦";
    case "time": return "时间起卦";
    case "manual": return "手动起卦";
  }
}
