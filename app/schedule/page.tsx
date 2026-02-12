import type { Metadata } from "next"
import Link from "next/link"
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
      <section className="relative overflow-hidden bg-emerald-950 py-24 sm:py-32">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400 mb-4">
              Competition Calendar
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-emerald-50 sm:text-5xl lg:text-6xl text-balance leading-[1.1]">
              2025-2026 Schedule
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-emerald-200/80">
              Important dates for ACSL contests and finals throughout the
              academic year.
            </p>
          </div>
        </div>
      </section>

      {/* Schedule Timeline */}
      <section className="bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-3xl px-6">
          <div className="flex flex-col gap-4">
            {schedule.map((item, index) => (
              <div
                key={index}
                className={`group relative flex items-start gap-5 rounded-2xl border p-6 transition-all hover:shadow-lg ${
                  item.type === "finals"
                    ? "border-emerald-300 bg-emerald-50 hover:border-emerald-400"
                    : "border-border bg-card hover:border-stone-300"
                }`}
              >
                <div className="flex flex-col items-center">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                      item.type === "finals"
                        ? "bg-emerald-900 text-emerald-200"
                        : "bg-stone-100 text-stone-600 group-hover:bg-emerald-50 group-hover:text-emerald-700"
                    } transition-colors`}
                  >
                    {item.type === "finals" ? (
                      <Star className="h-5 w-5" />
                    ) : (
                      <span className="text-lg font-extrabold">{index + 1}</span>
                    )}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="text-lg font-bold text-foreground">
                      {item.event}
                    </h3>
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      item.type === "finals"
                        ? "bg-emerald-900 text-emerald-100"
                        : "bg-stone-100 text-stone-600"
                    }`}>
                      {item.platform}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {item.dateRange}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Important Notes */}
          <div className="mt-10 rounded-2xl bg-stone-100 p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                <Info className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">Important Notes</h3>
                <ul className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                    All contests are conducted on HackerRank
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                    Contest windows allow flexible scheduling within the date range
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                    Finals are completed independently on HackerRank
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                    We support equitable participation through need-based fee waivers
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-14 rounded-2xl bg-emerald-900 p-8 sm:p-10 text-center">
            <h3 className="text-xl font-bold text-emerald-50">
              Ready to compete this season?
            </h3>
            <p className="mt-2 text-sm text-emerald-200/70">
              Registration is open for the 2025-2026 academic year.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-50 px-6 py-3 text-sm font-semibold text-emerald-900 hover:bg-white transition-all"
              >
                Register Now
              </a>
              <Link
                href="/resources"
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-600/40 px-6 py-3 text-sm font-semibold text-emerald-100 hover:bg-emerald-800/50 transition-all"
              >
                View Study Materials
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
