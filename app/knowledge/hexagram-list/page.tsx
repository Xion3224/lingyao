"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { HEXAGRAMS } from "@/lib/data/hexagrams";
import { searchHexagrams } from "@/lib/data/hexagram-utils";
import { Search } from "lucide-react";

export default function HexagramListPage() {
  const [query, setQuery] = useState("");
  const filtered = query ? searchHexagrams(query) : HEXAGRAMS;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 px-4 py-8 max-w-4xl mx-auto w-full">
        <h1 className="font-heading text-3xl text-center mb-4">六十四卦速查</h1>
        <div className="relative mb-6 max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索卦名..."
            className="pl-10"
          />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {filtered.map((hex) => (
            <Card key={hex.id} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="pt-4 text-center">
                <div className="text-3xl mb-1">{hex.symbol}</div>
                <p className="font-heading text-sm">{hex.name}</p>
                <div className="flex gap-1 justify-center mt-1">
                  <Badge variant="outline" className="text-[10px] px-1">{hex.palace}</Badge>
                  <Badge variant="outline" className="text-[10px] px-1">{hex.element}</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
