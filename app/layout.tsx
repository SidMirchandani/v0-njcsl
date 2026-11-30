import type React from "react";
import type { Metadata, Viewport } from "next";
import { Quicksand } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { InteractiveEffects } from "@/components/interactive-effects";
import { ScrollReveal } from "@/components/scroll-reveal";
import { THEME_INIT_SCRIPT } from "@/components/theme-toggle";

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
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
    <html
      lang="en"
      className={`${quicksand.variable} bg-background`}
      suppressHydrationWarning
    >
      <head>
        {/* Runs before first paint so a dark-theme reader never sees a white
            flash. dangerouslySetInnerHTML is the only way to inline it. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="font-sans antialiased selection:bg-primary/20 selection:text-primary">
        {/* `[data-reveal]` hides itself and waits for an observer to say it is
            visible. Without JS that observer never runs, so everything below
            the fold would stay invisible — this hands those readers the
            finished page. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <InteractiveEffects />
        <ScrollReveal />
        <SiteHeader />
        <main className="min-h-screen">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
