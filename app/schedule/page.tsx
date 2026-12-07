import type { Metadata } from "next"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Star, CalendarDays, Info, ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Schedule",
  description:
    "View the 2026–27 ACSL competition schedule, contest windows, and Finals dates.",
}

type ScheduleItem = {
  dateRange: string
  event: string
  platform: string
  type: "contest" | "finals"
  /** NJCSL's own, earlier deadline. Set only where NJCSL enforces one. */
  njcslDeadline?: string
}

const schedule: ScheduleItem[] = [
  {
    dateRange: "Oct 19, 2026 – Jan 10, 2027",
    njcslDeadline: "Dec 15, 2026, 11:59 PM",
    event: "ACSL Contest #1",
    platform: "HackerRank",
    type: "contest"
  },
  {
    dateRange: "Jan 4, 2027 – Feb 28, 2027",
    event: "ACSL Contest #2",
    platform: "HackerRank",
    type: "contest"
  },
  {
    dateRange: "Feb 1, 2027 – Apr 11, 2027",
    event: "ACSL Contest #3",
    platform: "HackerRank",
    type: "contest"
  },
  {
    dateRange: "Mar 1, 2027 – May 23, 2027",
    event: "ACSL Contest #4",
    platform: "HackerRank",
    type: "contest"
  },
  {
    dateRange: "Invitations May 1 – May 28, 2027",
    event: "Finals invitations",
    platform: "By email",
    type: "contest"
  },
  {
    dateRange: "Saturday, May 29, 2027",
    event: "ACSL Invitational Finals",
    platform: "HackerRank",
    type: "finals"
  },
]

export default function SchedulePage() {
  return (
    <>
      {/* Page Header */}
      <section className="relative overflow-hidden border-b border-border pt-36 pb-20 sm:pt-44 sm:pb-24">
        <div className="texture-grid texture-fade pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p data-reveal className="eyebrow mb-5">2026&ndash;27 Season</p>
            <h1
              data-reveal
              data-delay="1"
              className="display text-4xl text-foreground sm:text-5xl lg:text-[3.5rem]"
            >
              Competition Schedule
            </h1>
            <p
              data-reveal
              data-delay="2"
              className="measure mt-6 text-lg leading-relaxed text-muted-foreground"
            >
              Important dates for ACSL contests and finals throughout the
              academic year.
            </p>
          </div>
        </div>
      </section>

      {/* Schedule List */}
      <section className="bg-surface border-y border-border py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <div className="flex flex-col gap-4">
            {schedule.map((item, index) => (
              <Card
                key={index}
                data-reveal
                data-reveal-group="schedule"
                className={`glass-hover ${
                  item.type === "finals" ? "!border-primary/40" : ""
                }`}
              >
                <CardContent className="flex items-start gap-4 p-5">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                      item.type === "finals"
                        ? "bg-primary text-primary-foreground"
                        : "bg-accent border border-border text-primary"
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
                    {item.njcslDeadline && (
                      <p className="mt-1.5 text-sm font-semibold text-foreground">
                        <span className="text-[#05976a] dark:text-primary">NJCSL deadline:</span>{" "}
                        {item.njcslDeadline}
                      </p>
                    )}
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <span className="flex items-center gap-1 text-sm text-muted-foreground">
                        <CalendarDays className="h-3.5 w-3.5" />
                        <span>
                          {item.njcslDeadline && "ACSL window: "}
                          {item.dateRange}
                        </span>
                      </span>
                      <Badge
                        variant="secondary"
                        className="text-xs font-normal"
                      >
                        {item.platform}
                      </Badge>
                    </div>
                    {item.njcslDeadline && (
                      <p className="mt-3 border-t border-border pt-3 text-sm text-muted-foreground">
                        Take Contest #1 by NJCSL&rsquo;s Dec 15 deadline to keep
                        your team spot.{" "}
                        <Link
                          href="/faq#early-deadline"
                          className="font-semibold text-primary hover:underline"
                        >
                          Why?
                        </Link>
                      </p>
                    )}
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
                      range; each closes at 11:59pm on its final day
                    </li>
                    <li>Finals are completed independently on HackerRank</li>
                    <li>
                      ACSL charges a nominal per-student fee for the Finals
                    </li>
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
                href="https://forms.gle/hv5LPPbVb1rhn7kt5"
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
