/** 起卦方式 */
export type DivinationMethod = "coin" | "number" | "time" | "manual";

/** 单爻类型：6=老阴(变), 7=少阳(不变), 8=少阴(不变), 9=老阳(变) */
export type YaoValue = 6 | 7 | 8 | 9;

/** 起卦结果 */
export interface DivinationResult {
  /** 起卦方式 */
  method: DivinationMethod;
  /** 本卦 ID (1-64) */
  hexagramId: number;
  /** 变卦 ID (如有动爻)，无动爻则为 null */
  changedHexagramId: number | null;
  /** 动爻位置数组 (0-based, 从下往上) */
  changingLines: number[];
  /** 六爻值 (从下往上) */
  yaoValues: YaoValue[];
  /** 数字起卦的输入 (如有) */
  numbers?: [number, number];
  /** 时间起卦的农历信息 (如有) */
  timeInfo?: string;
}
