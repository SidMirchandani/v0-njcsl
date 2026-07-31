import type { Metadata } from "next"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { FloatingBits } from "@/components/floating-bits"
import { Badge } from "@/components/ui/badge"
import { Trophy, Star, CalendarDays, Info, ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Schedule",
  description:
    "View the 2025-2026 ACSL competition schedule, contest dates, and important information.",
}

const schedule = [
  {
    dateRange: "Oct 20, 2025 - Jan 11, 2026",
    event: "ACSL Contest #1",
    platform: "HackerRank",
    type: "contest" as const,
  },
  {
    dateRange: "Jan 5, 2026 - Mar 1, 2026",
    event: "ACSL Contest #2",
    platform: "HackerRank",
    type: "contest" as const,
  },
  {
    dateRange: "Feb 2, 2026 - Apr 12, 2026",
    event: "ACSL Contest #3",
    platform: "HackerRank",
    type: "contest" as const,
  },
  {
    dateRange: "Mar 2, 2026 - May 17, 2026",
    event: "ACSL Contest #4",
    platform: "HackerRank",
    type: "contest" as const,
  },
  {
    dateRange: "May 23, 2026",
    event: "ACSL Finals",
    platform: "HackerRank",
    type: "finals" as const,
  },
]

export default function SchedulePage() {
  return (
    <>
      {/* Page Header */}
      <section className="relative overflow-hidden bg-primary pattern-dots-dark pattern-move-slow pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle, #dbe5e0 1px, transparent 1px)`,
            backgroundSize: "32px 32px",
            maskImage: "linear-gradient(to bottom, black 30%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 30%, transparent 100%)",
          }}
        />
        <FloatingBits glyphs={["{ }", "</>", ";", "=>"]} tone="dark" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow eyebrow-light justify-center mb-4">2025&ndash;2026 Season</p>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl text-balance">
              Competition Schedule
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-white/85">
              Important dates for ACSL contests and finals throughout the
              academic year.
            </p>
          </div>
        </div>
      </section>

      {/* Schedule List */}
      <section className="pattern-dots-light py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <div className="flex flex-col gap-4">
            {schedule.map((item, index) => (
              <Card
                key={index}
                className={`glass-hover ${
                  item.type === "finals" ? "!border-primary/40" : ""
                }`}
              >
                <CardContent className="flex items-center gap-4 p-5">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                      item.type === "finals"
                        ? "bg-primary/85 backdrop-blur-md border border-white/40 text-primary-foreground"
                        : "bg-white/60 border border-emerald-600/15 text-primary"
                    }`}
                  >
                    {item.type === "finals" ? (
                      <Star className="h-5 w-5" />
                    ) : (
                      <Trophy className="h-5 w-5" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">
                      {item.event}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <span className="flex items-center gap-1 text-sm text-muted-foreground">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {item.dateRange}
                      </span>
                      <Badge
                        variant="secondary"
                        className="text-xs font-normal"
                      >
                        {item.platform}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Important Notes */}
          <Card className="mt-8">
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold text-foreground">
                    Important Notes
                  </h3>
                  <ul className="mt-2 flex flex-col gap-1.5 text-sm text-muted-foreground">
                    <li>All contests are conducted on HackerRank</li>
                    <li>
                      Contest windows allow flexible scheduling within the date
                      range
                    </li>
                    <li>Finals are completed independently on HackerRank</li>
                    <li>
                      We support equitable participation through need-based fee
                      waivers
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="mt-10 text-center">
            <p className="text-sm text-muted-foreground">
              Ready to compete this season?
            </p>
            <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 glass-primary rounded-xl px-5 py-2.5 text-sm font-bold text-white"
              >
                Register Now
              </a>
              <Link
                href="/resources"
                className="inline-flex items-center justify-center gap-2 glass-btn rounded-xl px-5 py-2.5 text-sm font-bold text-foreground"
              >
                View Study Materials
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
