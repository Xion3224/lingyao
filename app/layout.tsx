import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Serif_SC } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Disclaimer } from "@/components/layout/Disclaimer";
import { AuthProvider } from "@/lib/auth/context";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSerifSC = Noto_Serif_SC({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

export const metadata: Metadata = {
  title: "灵爻 - 周易卜卦平台",
  description: "灵爻，一款融合传统周易智慧与现代AI技术的在线卜卦平台。支持金钱卦、数字卦、时间卦、手动起卦四种方式，结合DeepSeek AI提供个性化解卦。",
  keywords: "周易,卜卦,算卦,易经,六十四卦,AI解卦,在线卜卦,金钱卦,梅花易数",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} ${notoSerifSC.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <AuthProvider>
          {children}
          <Disclaimer />
          <Toaster position="top-center" richColors />
        </AuthProvider>
      </body>
    </html>
  );
}
