import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Hexagram } from "@/lib/data/hexagrams";

interface Props {
  hexagram: Hexagram;
  isChanged?: boolean;
  changingLines?: number[];
}

export function HexagramDisplay({ hexagram, isChanged, changingLines }: Props) {
  return (
    <Card className={isChanged ? "border-gold/50" : ""}>
      <CardContent className="pt-6 text-center">
        {isChanged && (
          <Badge className="mb-2 bg-gold text-ink">变卦</Badge>
        )}
        <div className="text-6xl mb-3">{hexagram.symbol}</div>
        <h2 className="font-heading text-2xl mb-1">{hexagram.name}</h2>
        <p className="text-sm text-muted-foreground">
          第 {hexagram.id} 卦 · {hexagram.palace} · {hexagram.element}
        </p>

        {/* 六爻展示 */}
        <div className="mt-4 flex flex-col items-center gap-1">
          {[...hexagram.lines].reverse().map((line, revIdx) => {
            const idx = 5 - revIdx; // 0-based from bottom
            const isChanging = changingLines?.includes(idx);
            return (
              <div
                key={idx}
                className={`flex items-center gap-2 py-1 ${
                  isChanging ? "text-vermillion font-bold" : ""
                }`}
              >
                <span className="text-xs text-muted-foreground w-8">
                  {isChanging ? "⚡" : ""}
                </span>
                <span className="text-2xl">
                  {line === "阳" ? "━━━━━" : "━━ ━━"}
                </span>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
