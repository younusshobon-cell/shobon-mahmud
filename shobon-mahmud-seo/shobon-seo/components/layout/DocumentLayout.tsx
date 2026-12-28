import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Inter_Tight } from "next/font/google";
import "@/app/globals.css";
import "@/app/theme-v2.css";
import "@/app/theme-v3.css";

const interTight = Inter_Tight({ subsets: ["latin"], display: "swap", weight: ["400", "500", "600", "700"], variable: "--font-inter-tight" });
export function DocumentLayout({
  children, lang = "en",
}: {
  children: React.ReactNode; lang?: "en" | "ar" | "bn";
}) {
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className={`${GeistSans.variable} ${GeistMono.variable} ${interTight.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
