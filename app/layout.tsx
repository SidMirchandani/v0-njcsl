import type React from "react";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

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
    "Making ACSL participation accessible and free for elementary and middle school students across New Jersey. A 501(c)(3) non-profit organization.",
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
    <html lang="en" className={`${inter.variable} light`}>
      <body className="font-sans antialiased selection:bg-primary/20 selection:text-primary">
        <SiteHeader />
        <main className="min-h-screen pt-24 selection:bg-primary/20 selection:text-primary">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
