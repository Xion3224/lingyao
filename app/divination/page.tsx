import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Coins, Hash, Clock, SlidersHorizontal } from "lucide-react";

export const metadata: Metadata = {
  title: "起卦 - 灵爻",
  description: "选择起卦方式：金钱卦、数字起卦、时间起卦、手动起卦",
};

const methods = [
  {
    href: "/divination/coin",
    icon: Coins,
    title: "金钱卦",
    desc: "模拟三枚铜钱抛掷六次，经典传统起卦方式，带3D铜钱动画",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
  {
    href: "/divination/number",
    icon: Hash,
    title: "数字起卦",
    desc: "输入两个数字，按梅花易数规则自动计算卦象，简单快捷",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    href: "/divination/time",
    icon: Clock,
    title: "时间起卦",
    desc: "自动获取当前时间，按农历年月日时辰计算卦象，无需输入",
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
  {
    href: "/divination/manual",
    icon: SlidersHorizontal,
    title: "手动起卦",
    desc: "手动选择六爻阴阳和动爻，自由控制起卦结果",
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
];

export default function DivinationPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 px-4 py-8 max-w-2xl mx-auto w-full">
        <h1 className="font-heading text-3xl text-center text-foreground mb-2">
          选择起卦方式
        </h1>
        <p className="text-center text-muted-foreground mb-8 text-sm">
          静心凝神，选择一种方式开始卜卦
        </p>
        <div className="grid gap-4">
          {methods.map(({ href, icon: Icon, title, desc, color, bg }) => (
            <Link key={href} href={href}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer border-border/50 hover:border-vermillion/30">
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  <div className={`p-3 rounded-xl ${bg}`}>
                    <Icon className={`w-6 h-6 ${color}`} />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{title}</CardTitle>
                    <CardDescription className="text-sm">{desc}</CardDescription>
                  </div>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
