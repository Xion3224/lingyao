"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { performTimeDivination } from "@/lib/divination";
import { Clock, Calendar } from "lucide-react";

export default function TimeDivinationPage() {
  const router = useRouter();
  const now = new Date();

  const handleDivination = () => {
    const result = performTimeDivination();
    localStorage.setItem("divination_result", JSON.stringify(result));
    router.push("/divination/result");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 px-4 py-8 max-w-lg mx-auto w-full">
        <h1 className="font-heading text-3xl text-center text-foreground mb-2">
          时间起卦
        </h1>
        <p className="text-center text-muted-foreground mb-8 text-sm">
          自动获取当前时间，按梅花易数规则计算卦象
        </p>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-green-500" />
              当前时间
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-xl">
              <Calendar className="w-8 h-8 text-vermillion" />
              <div>
                <p className="text-lg font-medium">
                  {now.getFullYear()}年{now.getMonth() + 1}月{now.getDate()}日
                </p>
                <p className="text-sm text-muted-foreground">
                  {now.getHours()}:{now.getMinutes().toString().padStart(2, "0")}
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              点击下方按钮，系统将基于当前时间自动计算卦象
            </p>
            <Button
              onClick={handleDivination}
              className="w-full bg-vermillion text-ivory hover:bg-vermillion-light py-6 text-lg rounded-xl"
            >
              开始起卦
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
