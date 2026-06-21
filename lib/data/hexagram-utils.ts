import { HEXAGRAMS, type Hexagram } from "./hexagrams";

/** 按 ID 查找卦象 */
export function getHexagramById(id: number): Hexagram | undefined {
  return HEXAGRAMS.find((h) => h.id === id);
}

/** 按名称模糊搜索 */
export function searchHexagrams(query: string): Hexagram[] {
  const q = query.toLowerCase();
  return HEXAGRAMS.filter(
    (h) =>
      h.name.includes(query) ||
      h.hexagramText.includes(query) ||
      h.symbol.includes(query)
  );
}

/** 按八宫筛选 */
export function getHexagramsByPalace(palace: string): Hexagram[] {
  return HEXAGRAMS.filter((h) => h.palace === palace);
}

/** 按五行筛选 */
export function getHexagramsByElement(element: string): Hexagram[] {
  return HEXAGRAMS.filter((h) => h.element === element);
}

/** 获取所有八宫名称 */
export function getAllPalaces(): string[] {
  return [...new Set(HEXAGRAMS.map((h) => h.palace))];
}

/** 获取所有五行 */
export function getAllElements(): string[] {
  return [...new Set(HEXAGRAMS.map((h) => h.element))];
}
