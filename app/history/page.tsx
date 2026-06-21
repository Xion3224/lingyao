"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth/context";
import { getUserDivinationHistory } from "@/lib/supabase/db";
import { getHexagramById } from "@/lib/data/hexagram-utils";
import { getMethodLabel } from "@/lib/divination";
import type { DivinationRecord } from "@/lib/supabase/db";
import type { Hexagram } from "@/lib/data/hexagrams";
import { History as HistoryIcon, LogIn, Coins, Hash, Clock, SlidersHorizontal, Trash2 } from "lucide-react";
import { deleteDivinationRecord } from "@/lib/supabase/db";

const methodIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  coin: Coins,
  number: Hash,
  time: Clock,
  manual: SlidersHorizontal,
};

export default function HistoryPage() {
  const { user, loading: authLoading } = useAuth();
  const [records, setRecords] = useState<(DivinationRecord & { hexagram?: Hexagram })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      setLoading(false);
      // 加载本地记录
      try {
        const local = JSON.parse(localStorage.getItem("local_history") || "[]");
        setRecords(local);
      } catch { setRecords([]); }
      return;
    }
    if (!user) return;
    getUserDivinationHistory(user.id).then((data) => {
      const enriched = data.map((r) => ({
        ...r,
        hexagram: getHexagramById(r.hexagram_id),
      }));
      setRecords(enriched);
      setLoading(false);
    });
  }, [user, authLoading]);

  const handleDelete = async (id: string) => {
    if (!user) return;
    await deleteDivinationRecord(id);
    setRecords((prev) => prev.filter((r) => r.id !== id));
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="animate-pulse text-muted-foreground">加载中...</div>
        </main>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center px-4">
          <HistoryIcon className="w-16 h-16 text-muted-foreground mb-4" />
          <h2 className="text-xl font-heading mb-2">登录查看卜卦历史</h2>
          <p className="text-muted-foreground mb-6 text-center text-sm">
            登录后可查看和保存你的所有卜卦记录
          </p>
          <Link href="/auth/login" className="inline-flex items-center justify-center bg-vermillion text-ivory rounded-lg px-4 py-2 text-sm font-medium">
            <LogIn className="w-4 h-4 mr-1" /> 去登录
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 px-4 py-8 max-w-2xl mx-auto w-full">
        <h1 className="font-heading text-3xl text-center mb-6">卜卦历史</h1>
        {records.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <HistoryIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>还没有卜卦记录</p>
            <Link href="/divination" className="inline-flex items-center text-vermillion underline mt-2">
              开始卜卦
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {records.map((record) => {
              const Icon = methodIcons[record.method] || Coins;
              return (
                <Card key={record.id} className="hover:shadow-sm transition-shadow">
                  <CardContent className="flex items-center gap-4 py-4">
                    <Icon className="w-8 h-8 text-vermillion shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-heading text-lg">
                          {record.hexagram?.name || `卦 #${record.hexagram_id}`}
                        </span>
                        <span className="text-2xl">{record.hexagram?.symbol}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                        <Badge variant="outline" className="text-xs">
                          {getMethodLabel(record.method)}
                        </Badge>
                        <span>{new Date(record.created_at).toLocaleDateString("zh-CN")}</span>
                        {record.question && (
                          <span className="truncate max-w-[150px]">"{record.question}"</span>
                        )}
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(record.id)}
                      className="text-muted-foreground hover:text-destructive shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
