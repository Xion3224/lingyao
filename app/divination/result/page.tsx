"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { HexagramDisplay } from "@/components/result/HexagramDisplay";
import { OriginalText } from "@/components/result/OriginalText";
import { Interpretation } from "@/components/result/Interpretation";
import { AIInterpretation } from "@/components/result/AIInterpretation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getHexagramById } from "@/lib/data/hexagram-utils";
import type { DivinationResult } from "@/lib/divination";
import type { Hexagram } from "@/lib/data/hexagrams";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { ErrorBoundary } from "@/components/ErrorBoundary";

export default function ResultPage() {
  const router = useRouter();
  const [result, setResult] = useState<DivinationResult | null>(null);
  const [hexagram, setHexagram] = useState<Hexagram | null>(null);
  const [changedHexagram, setChangedHexagram] = useState<Hexagram | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("divination_result");
      if (!stored) {
        setError("未找到卜卦结果，请先起卦。");
        return;
      }
      const parsed: DivinationResult = JSON.parse(stored);
      setResult(parsed);

      const hex = getHexagramById(parsed.hexagramId);
      if (!hex) {
        setError(`未找到本卦 ID=${parsed.hexagramId}`);
        return;
      }
      setHexagram(hex);

      if (parsed.changedHexagramId) {
        const changed = getHexagramById(parsed.changedHexagramId);
        if (changed) setChangedHexagram(changed);
      }
    } catch (e) {
      setError("读取卜卦结果失败，请重新起卦。");
    }
  }, []);

  if (error) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center px-4">
          <p className="text-destructive mb-4">{error}</p>
          <Button onClick={() => router.push("/divination")}>
            <ArrowLeft className="w-4 h-4 mr-1" /> 返回起卦
          </Button>
        </main>
      </div>
    );
  }

  if (!result || !hexagram) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="animate-pulse text-muted-foreground">加载中...</div>
        </main>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 px-4 py-6 max-w-2xl mx-auto w-full space-y-6">
          {/* 顶部操作栏 */}
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => router.push("/divination")}
            >
              <ArrowLeft className="w-4 h-4 mr-1" /> 重新起卦
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                localStorage.removeItem("divination_result");
                router.push("/divination");
              }}
            >
              <RefreshCw className="w-4 h-4 mr-1" /> 再来一次
            </Button>
          </div>

          {/* 卦象展示区域 */}
          <div className="grid gap-4 md:grid-cols-2">
            <HexagramDisplay
              hexagram={hexagram}
              changingLines={result.changingLines}
            />
            {changedHexagram && (
              <HexagramDisplay
                hexagram={changedHexagram}
                isChanged
                changingLines={result.changingLines}
              />
            )}
          </div>

          {/* 动爻提示 */}
          {result.changingLines.length > 0 && (
            <Card className="p-3 bg-vermillion/5 border-vermillion/20">
              <p className="text-sm text-center text-vermillion">
                本卦有 {result.changingLines.length} 个动爻
                （第 {result.changingLines.map((i) => i + 1).join("、")} 爻），
                动爻阴阳互变后得变卦「{changedHexagram?.name}」
              </p>
            </Card>
          )}

          {/* 卦辞/彖传/象传/爻辞 */}
          <OriginalText
            hexagramText={hexagram.hexagramText}
            tuanZhuan={hexagram.tuanZhuan}
            xiangZhuan={hexagram.xiangZhuan}
            yaoTexts={hexagram.yaoTexts}
            changingLines={result.changingLines}
          />

          {/* 白话解读 */}
          <section>
            <h3 className="font-heading text-xl mb-3">白话解读</h3>
            <Interpretation interpretation={hexagram.interpretation} />
          </section>

          {/* 变卦解读 */}
          {changedHexagram && (
            <section>
              <h3 className="font-heading text-xl mb-3">
                变卦「{changedHexagram.name}」解读
              </h3>
              <Interpretation interpretation={changedHexagram.interpretation} />
            </section>
          )}

          {/* AI 解卦 */}
          <AIInterpretation
            hexagramId={result.hexagramId}
            hexagramName={hexagram.name}
            changingLines={result.changingLines}
            changedHexagramId={result.changedHexagramId}
          />
        </main>
      </div>
    </ErrorBoundary>
  );
}
