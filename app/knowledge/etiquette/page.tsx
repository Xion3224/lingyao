import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = { title: "卜卦礼仪 - 灵爻", description: "卜卦前的准备与注意事项" };

export default function EtiquettePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 px-4 py-8 max-w-2xl mx-auto w-full space-y-6">
        <h1 className="font-heading text-3xl text-center">卜卦礼仪</h1>

        <Card>
          <CardHeader><CardTitle>卜卦前准备</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>1. <strong>静心凝神</strong>：找一个安静的环境，放下杂念，深呼吸几次，让自己平静下来。</p>
            <p>2. <strong>明确问题</strong>：心中默念你想问的问题，越具体越好。避免模糊、笼统的提问。</p>
            <p>3. <strong>诚心诚意</strong>：以真诚之心求问，不可抱着试探或游戏的心态。</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>注意事项</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>• 同一问题不宜反复卜卦，一般以一次为准。</p>
            <p>• 心不诚、意不正时不卜。</p>
            <p>• 结果仅供参考，人生重大决策请理性判断。</p>
            <p>• 周易卜卦是一种文化传承和哲学思考方式，不是迷信。</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>正确看待卜卦</CardTitle></CardHeader>
          <CardContent className="text-sm">
            <p>《周易》的本质是帮助人们认识事物发展的规律，培养观察力和判断力。卦象给出的不是绝对的"命运"，而是对当前形势的一种分析和参考。</p>
            <p className="mt-2">真正的智慧在于：了解规律，顺应时势，同时积极发挥自己的主观能动性。</p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
