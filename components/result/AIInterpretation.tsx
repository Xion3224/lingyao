"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sparkles, Loader2 } from "lucide-react";

interface Props {
  hexagramId: number;
  hexagramName: string;
  changingLines: number[];
  changedHexagramId: number | null;
}

export function AIInterpretation({
  hexagramId,
  hexagramName,
  changingLines,
  changedHexagramId,
}: Props) {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAsk = async () => {
    if (!question.trim() || loading) return;
    setLoading(true);
    setError(null);
    setResult("");

    try {
      const res = await fetch("/api/ai/interpret", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hexagramId,
          hexagramName,
          changingLines,
          changedHexagramId,
          question: question.trim(),
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "请求失败");
      }

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      if (!reader) throw new Error("No response body");

      let fullText = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        fullText += chunk;
        setResult(fullText);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "未知错误");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Sparkles className="w-5 h-5 text-gold" />
          AI 智能解卦
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="输入你想问的具体问题（如：这份工作适合我吗？）"
            disabled={loading}
            className="flex-1"
          />
          <Button
            onClick={handleAsk}
            disabled={loading || !question.trim()}
            className="bg-gold text-ink hover:bg-gold/80"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "解卦"}
          </Button>
        </div>

        {error && (
          <p className="text-sm text-destructive">错误：{error}</p>
        )}

        {result && (
          <ScrollArea className="max-h-80">
            <div className="text-sm leading-relaxed whitespace-pre-wrap text-foreground p-3 bg-muted/50 rounded-lg">
              {result}
            </div>
          </ScrollArea>
        )}

        {!result && !loading && !error && (
          <p className="text-sm text-muted-foreground text-center">
            输入你的具体问题，AI 将结合卦象为你提供个性化解读
          </p>
        )}
      </CardContent>
    </Card>
  );
}
