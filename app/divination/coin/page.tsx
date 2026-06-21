"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Coin3D } from "@/components/divination/Coin3D";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { tossOnce, performCoinDivination } from "@/lib/divination";
import type { CoinTossResult } from "@/lib/divination";
import { ArrowDown, ArrowUp, RefreshCw } from "lucide-react";

const YAO_LABELS: Record<number, string> = {
  6: "老阴 ⚋ (变)",
  7: "少阳 ⚊",
  8: "少阴 ⚋",
  9: "老阳 ⚊ (变)",
};

export default function CoinDivinationPage() {
  const router = useRouter();
  const [tosses, setTosses] = useState<CoinTossResult[]>([]);
  const [flipping, setFlipping] = useState(false);
  const [currentResults, setCurrentResults] = useState<(boolean | null)[]>([null, null, null]);

  const handleToss = useCallback(() => {
    if (flipping || tosses.length >= 6) return;
    setFlipping(true);
    setCurrentResults([null, null, null]);

    setTimeout(() => {
      const result = tossOnce();
      setTosses((prev) => [...prev, result]);
      setCurrentResults(result.coins);
      setFlipping(false);
    }, 1200);
  }, [flipping, tosses.length]);

  const handleComplete = useCallback(() => {
    if (tosses.length !== 6) return;
    const result = performCoinDivination(tosses);
    // 存储结果到 localStorage 供结果页读取
    localStorage.setItem("divination_result", JSON.stringify(result));
    router.push("/divination/result");
  }, [tosses, router]);

  const handleReset = useCallback(() => {
    setTosses([]);
    setCurrentResults([null, null, null]);
    setFlipping(false);
  }, []);

  const yaoLine = (result: CoinTossResult, index: number) => {
    const isYang = result.yaoValue === 7 || result.yaoValue === 9;
    const isChanging = result.changing;
    return (
      <div key={index} className="flex items-center gap-3 animate-fade-in-up">
        <span className="text-xs text-muted-foreground w-10 text-right">
          第{tosses.length - index}次
        </span>
        <div className="flex-1 flex items-center gap-2 py-2 px-3 bg-muted/50 rounded-lg">
          {/* 三枚铜钱 */}
          <div className="flex gap-1">
            {result.coins.map((coin, ci) => (
              <span
                key={ci}
                className={`text-lg ${coin ? "text-gold" : "text-muted-foreground"}`}
              >
                {coin ? "●" : "○"}
              </span>
            ))}
          </div>
          <span className="text-muted-foreground">→</span>
          {/* 爻象 */}
          <span
            className={`text-lg font-bold ${
              isYang ? "text-vermillion" : "text-foreground"
            }`}
          >
            {isYang ? "⚊" : "⚋"}
          </span>
          <span className="text-sm text-muted-foreground">
            {YAO_LABELS[result.yaoValue]}
          </span>
          {isChanging && (
            <Badge variant="outline" className="text-xs border-vermillion text-vermillion">
              动爻
            </Badge>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 px-4 py-8 max-w-2xl mx-auto w-full">
        <h1 className="font-heading text-3xl text-center text-foreground mb-2">
          金钱卦
        </h1>
        <p className="text-center text-muted-foreground mb-6 text-sm">
          点击抛掷按钮，共需抛掷六次，从下往上逐爻生成卦象
        </p>

        {/* 3D 铜钱 */}
        <Card className="mb-6 p-0 overflow-hidden">
          <Coin3D
            flipping={flipping}
            results={currentResults}
          />
        </Card>

        {/* 抛掷按钮 */}
        <div className="flex justify-center gap-3 mb-6">
          {tosses.length < 6 ? (
            <Button
              onClick={handleToss}
              disabled={flipping}
              size="lg"
              className="bg-vermillion text-ivory hover:bg-vermillion-light px-8 py-6 text-lg rounded-xl"
            >
              {flipping ? "抛掷中..." : `第 ${tosses.length + 1} 次抛掷`}
            </Button>
          ) : (
            <Button
              onClick={handleComplete}
              size="lg"
              className="bg-gold text-ink hover:bg-gold/80 px-8 py-6 text-lg rounded-xl"
            >
              查看卦象结果
            </Button>
          )}
          {tosses.length > 0 && (
            <Button onClick={handleReset} variant="outline" size="lg">
              <RefreshCw className="w-4 h-4 mr-1" /> 重新开始
            </Button>
          )}
        </div>

        {/* 爻线展示（从下往上） */}
        {tosses.length > 0 && (
          <Card className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-heading text-lg">卦象爻线</h2>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <ArrowUp className="w-3 h-3" /> 上
                <ArrowDown className="w-3 h-3" /> 下
              </div>
            </div>
            <div className="flex flex-col-reverse gap-1">
              {[...tosses].reverse().map((t, i) => yaoLine(t, i))}
            </div>
            {tosses.length < 6 && (
              <p className="text-center text-xs text-muted-foreground mt-3">
                还需抛掷 {6 - tosses.length} 次
              </p>
            )}
          </Card>
        )}
      </main>
    </div>
  );
}
