"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { performManualDivination } from "@/lib/divination";
import { ArrowUp, ArrowDown } from "lucide-react";

const YAO_NAMES = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"];

export default function ManualDivinationPage() {
  const router = useRouter();
  const [lines, setLines] = useState<boolean[]>([true, true, true, true, true, true]);
  const [changingLines, setChangingLines] = useState<Set<number>>(new Set());

  const toggleLine = (index: number) => {
    setLines((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  const toggleChanging = (index: number) => {
    setChangingLines((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const handleSubmit = () => {
    const result = performManualDivination(lines, [...changingLines]);
    localStorage.setItem("divination_result", JSON.stringify(result));
    router.push("/divination/result");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 px-4 py-8 max-w-lg mx-auto w-full">
        <h1 className="font-heading text-3xl text-center text-foreground mb-2">
          手动起卦
        </h1>
        <p className="text-center text-muted-foreground mb-2 text-sm">
          点击爻线切换阴阳，点击「动」标记为动爻
        </p>
        <div className="flex items-center justify-center gap-2 mb-8 text-xs text-muted-foreground">
          <ArrowUp className="w-3 h-3" /> 上爻
          <ArrowDown className="w-3 h-3" /> 下爻
        </div>

        <Card>
          <CardHeader>
            <CardTitle>设置六爻</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3">
              {[...lines].reverse().map((isYang, revIndex) => {
                const index = 5 - revIndex;
                return (
                  <div key={index} className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground w-10 text-right">
                      {YAO_NAMES[index]}
                    </span>
                    <button
                      onClick={() => toggleLine(index)}
                      className={`flex-1 py-3 px-4 rounded-lg text-center text-2xl font-bold transition-all ${
                        isYang
                          ? "bg-vermillion/10 border border-vermillion text-vermillion"
                          : "bg-muted border border-border text-foreground"
                      }`}
                    >
                      {isYang ? "⚊ 阳" : "⚋ 阴"}
                    </button>
                    <button
                      onClick={() => toggleChanging(index)}
                      className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                        changingLines.has(index)
                          ? "bg-gold text-ink"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      动
                    </button>
                  </div>
                );
              })}
            </div>

            {changingLines.size > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="text-xs text-muted-foreground">动爻：</span>
                {[...changingLines].map((i) => (
                  <Badge key={i} variant="outline" className="text-xs border-vermillion text-vermillion">
                    {YAO_NAMES[i]}
                  </Badge>
                ))}
              </div>
            )}

            <Button
              onClick={handleSubmit}
              className="w-full mt-6 bg-vermillion text-ivory hover:bg-vermillion-light py-6 text-lg rounded-xl"
            >
              确认起卦
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
