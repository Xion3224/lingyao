import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = { title: "周易入门 - 灵爻", description: "周易基础知识入门" };

export default function IntroPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 px-4 py-8 max-w-2xl mx-auto w-full space-y-6">
        <h1 className="font-heading text-3xl text-center">周易基础入门</h1>

        <Card>
          <CardHeader><CardTitle>什么是周易？</CardTitle></CardHeader>
          <CardContent className="prose prose-sm">
            <p>《周易》又称《易经》，是中国最古老的哲学经典之一，被誉为"群经之首，大道之源"。它通过六十四卦的系统，揭示了宇宙万物变化的规律。</p>
            <p className="mt-2">周易的核心思想是"变易"——世间万物都在不断变化之中。通过卜卦，人们可以在变化中寻找规律，在不确定中找到方向。</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>八卦</CardTitle></CardHeader>
          <CardContent>
            <p className="text-sm mb-3">八卦是六十四卦的基础，每卦由三个爻组成：</p>
            <div className="grid grid-cols-4 gap-2 text-center text-sm">
              {[["☰","乾","天"],["☱","兑","泽"],["☲","离","火"],["☳","震","雷"],["☴","巽","风"],["☵","坎","水"],["☶","艮","山"],["☷","坤","地"]].map(([s,n,e]) => (
                <div key={n} className="p-2 bg-muted/50 rounded">
                  <div className="text-2xl">{s}</div>
                  <div className="font-heading">{n}</div>
                  <div className="text-xs text-muted-foreground">{e}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>起卦方法</CardTitle></CardHeader>
          <CardContent className="text-sm space-y-3">
            <div>
              <strong className="text-vermillion">金钱卦</strong>：最传统的起卦方式。准备三枚铜钱，心中默念问题，抛掷六次，每次记录正反面，从下往上组成六爻。
            </div>
            <div>
              <strong className="text-vermillion">数字起卦</strong>：按梅花易数规则，随意想出两个数字，分别对应上卦和下卦。
            </div>
            <div>
              <strong className="text-vermillion">时间起卦</strong>：以当前年月日时为依据，自动计算卦象，体现"天人合一"的思想。
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
