import type { DivinationResult, YaoValue } from "./types";
import { yaoValuesToHexagram } from "./engine";

/**
 * 金钱卦：模拟三枚铜钱抛掷
 * 三枚铜钱结果：
 * - 三个正面(阳) = 老阳 9 (动爻)
 * - 两个正面     = 少阴 8
 * - 一个正面     = 少阳 7
 * - 零个正面     = 老阴 6 (动爻)
 */
function tossThreeCoins(): YaoValue {
  // 每枚铜钱：true=正面(阳), false=反面(阴)
  const coins = [
    Math.random() < 0.5,
    Math.random() < 0.5,
    Math.random() < 0.5,
  ];
  const heads = coins.filter(Boolean).length;

  switch (heads) {
    case 3: return 9; // 老阳
    case 2: return 8; // 少阴
    case 1: return 7; // 少阳
    case 0: return 6; // 老阴
    default: return 7;
  }
}

/** 单次抛掷结果（用于动画展示） */
export interface CoinTossResult {
  coins: boolean[];    // 三枚铜钱的正反面
  yaoValue: YaoValue;  // 爻值
  changing: boolean;   // 是否为动爻
}

/** 执行一次抛掷 */
export function tossOnce(): CoinTossResult {
  const coins = [
    Math.random() < 0.5,
    Math.random() < 0.5,
    Math.random() < 0.5,
  ];
  const heads = coins.filter(Boolean).length;
  let yaoValue: YaoValue;
  switch (heads) {
    case 3: yaoValue = 9; break;
    case 2: yaoValue = 8; break;
    case 1: yaoValue = 7; break;
    case 0: yaoValue = 6; break;
    default: yaoValue = 7;
  }

  return {
    coins,
    yaoValue,
    changing: yaoValue === 6 || yaoValue === 9,
  };
}

/** 执行完整 6 次抛掷，返回起卦结果 */
export function performCoinDivination(
  tossResults: CoinTossResult[]
): DivinationResult {
  const yaoValues = tossResults.map((t) => t.yaoValue) as YaoValue[];
  const { hexagramId, changedHexagramId, changingLines } =
    yaoValuesToHexagram(yaoValues);

  return {
    method: "coin",
    hexagramId,
    changedHexagramId,
    changingLines,
    yaoValues,
  };
}
