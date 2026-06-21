"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { performNumberDivination } from "@/lib/divination";
import { Hash } from "lucide-react";

export default function NumberDivinationPage() {
  const router = useRouter();
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");

  const handleSubmit = () => {
    const n1 = parseInt(num1) || 0;
    const n2 = parseInt(num2) || 0;
    if (n1 <= 0 || n2 <= 0) return;

    const result = performNumberDivination(n1, n2);
    localStorage.setItem("divination_result", JSON.stringify(result));
    router.push("/divination/result");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 px-4 py-8 max-w-lg mx-auto w-full">
        <h1 className="font-heading text-3xl text-center text-foreground mb-2">
          数字起卦
        </h1>
        <p className="text-center text-muted-foreground mb-8 text-sm">
          心中默念问题，随意想出两个数字（1-999）
        </p>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Hash className="w-5 h-5 text-blue-500" />
              输入数字
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="num1">第一个数字</Label>
              <Input
                id="num1"
                type="number"
                min={1}
                max={999}
                value={num1}
                onChange={(e) => setNum1(e.target.value)}
                placeholder="输入数字（如 123）"
                className="text-lg"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="num2">第二个数字</Label>
              <Input
                id="num2"
                type="number"
                min={1}
                max={999}
                value={num2}
                onChange={(e) => setNum2(e.target.value)}
                placeholder="输入数字（如 456）"
                className="text-lg"
              />
            </div>
            <Button
              onClick={handleSubmit}
              disabled={!num1 || !num2}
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
