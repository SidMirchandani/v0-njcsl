import type { Metadata } from "next"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Star, CalendarDays, Info, ArrowRight } from "lucide-react"
import { PatternBackground } from "@/components/pattern-background"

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
      <section className="relative overflow-hidden border-b border-border bg-muted/30 py-16 sm:py-20">
        <PatternBackground pattern="circles" size={60} opacity={0.1} color="var(--primary)" />
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
              2025-2026 Schedule
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Important dates for ACSL contests and finals throughout the
              academic year.
            </p>
          </div>
        </div>
      </section>

      {/* Schedule List */}
      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <div className="flex flex-col gap-4">
            {schedule.map((item, index) => (
              <Card
                key={index}
                className={`border bg-card transition-all hover:shadow-md ${
                  item.type === "finals"
                    ? "border-primary/30 bg-secondary/30"
                    : "border-border"
                }`}
              >
                <CardContent className="flex items-center gap-4 p-5">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                      item.type === "finals"
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-primary"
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
          <Card className="mt-8 border border-border bg-muted/30">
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
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors"
              >
                Register Now
              </a>
              <Link
                href="/resources"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground shadow-sm hover:bg-muted transition-colors"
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
