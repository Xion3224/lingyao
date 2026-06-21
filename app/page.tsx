import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 flex-col items-center justify-center px-4 text-center">
        {/* 太极图动画 */}
        <div className="relative mb-8">
          <div className="animate-taiji-spin w-32 h-32 rounded-full border-4 border-vermillion relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1/2 h-full bg-vermillion" />
            <div className="absolute top-0 right-0 w-1/2 h-full bg-ivory" />
            <div className="absolute top-1/2 left-0 w-1/2 h-1/2 bg-ivory rounded-bl-full" />
            <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-vermillion rounded-tr-full" />
            <div className="absolute top-[30%] left-[22%] w-3 h-3 bg-ivory rounded-full" />
            <div className="absolute top-[70%] right-[22%] w-3 h-3 bg-vermillion rounded-full" />
          </div>
        </div>

        {/* 标题 */}
        <h1 className="font-heading text-5xl md:text-7xl text-vermillion mb-3">
          灵爻
        </h1>
        <p className="text-lg text-muted-foreground mb-2 max-w-md">
          周易卜卦 · AI 解卦
        </p>
        <p className="text-sm text-muted-foreground mb-10 max-w-md">
          融合传统周易智慧与现代人工智能，为您揭示卦象深处的玄机
        </p>

        {/* 行动按钮 */}
        <Link href="/divination">
          <button className="inline-flex items-center justify-center bg-vermillion text-ivory hover:bg-vermillion-light text-lg px-10 py-7 rounded-xl shadow-lg font-medium transition-all">
            开始卜卦
          </button>
        </Link>
      </main>
    </div>
  );
}
