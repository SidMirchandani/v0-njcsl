import type React from "react";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { InteractiveEffects } from "@/components/interactive-effects";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "NJCSL - New Jersey Computer Science League",
    template: "%s | NJCSL",
  },
  description:
    "Making ACSL participation accessible and free for elementary, middle, and high school students across New Jersey. A 501(c)(3) non-profit organization.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.png", type: "image/png" },
    ],
    apple: "/favicon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#047857",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} light bg-background`}>
      <body className="font-sans antialiased selection:bg-primary/20 selection:text-primary">
        {/* Ambient color field behind all glass surfaces */}
        <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden">
          <div className="ambient-blob bg-emerald-300/50 h-[460px] w-[460px] -top-24 -left-24" />
          <div
            className="ambient-blob bg-teal-200/60 h-[420px] w-[420px] top-1/4 right-[-120px]"
            style={{ animationDelay: "-7s", animationDuration: "24s" }}
          />
          <div
            className="ambient-blob bg-emerald-200/55 h-[500px] w-[500px] bottom-[-160px] left-1/3"
            style={{ animationDelay: "-13s", animationDuration: "28s" }}
          />
        </div>
        <InteractiveEffects />
        <SiteHeader />
        <main className="min-h-screen">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
