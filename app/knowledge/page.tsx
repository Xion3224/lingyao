import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Grid3X3, ScrollText } from "lucide-react";

export const metadata: Metadata = { title: "知识库 - 灵爻", description: "周易基础知识、六十四卦速查、卜卦礼仪" };

const entries = [
  { href: "/knowledge/hexagram-list", icon: Grid3X3, title: "六十四卦速查", desc: "浏览全部六十四卦的卦辞、爻辞和解读" },
  { href: "/knowledge/intro", icon: BookOpen, title: "周易基础入门", desc: "了解八卦、六十四卦、起卦方法等基础知识" },
  { href: "/knowledge/etiquette", icon: ScrollText, title: "卜卦礼仪", desc: "卜卦前的准备、心态调整和注意事项" },
];

export default function KnowledgePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 px-4 py-8 max-w-2xl mx-auto w-full">
        <h1 className="font-heading text-3xl text-center mb-8">知识库</h1>
        <div className="grid gap-4">
          {entries.map(({ href, icon: Icon, title, desc }) => (
            <Link key={href} href={href}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer border-border/50">
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  <div className="p-3 rounded-xl bg-vermillion/10">
                    <Icon className="w-6 h-6 text-vermillion" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{title}</CardTitle>
                    <CardDescription>{desc}</CardDescription>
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
