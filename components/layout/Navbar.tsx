"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Compass, BookOpen, History } from "lucide-react";

const navLinks = [
  { href: "/divination", label: "起卦", icon: Compass },
  { href: "/history", label: "历史", icon: History },
  { href: "/knowledge", label: "知识库", icon: BookOpen },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-heading text-2xl text-vermillion">灵爻</span>
        </Link>
        <nav className="flex items-center gap-1">
          {navLinks.map(({ href, label, icon: Icon }) => {
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={"inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-sm font-medium transition-all " + (active ? "bg-vermillion text-ivory" : "hover:bg-muted")}
              >
                <Icon className="mr-1 h-4 w-4" />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
