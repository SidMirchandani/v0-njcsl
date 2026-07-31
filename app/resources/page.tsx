import type { Metadata } from "next"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { FloatingBits } from "@/components/floating-bits"
import { DotField } from "@/components/dot-field"
import {
  BookOpen,
  Trophy,
  GraduationCap,
  ExternalLink,
  ArrowRight,
  FileText,
  Target,
  Code2,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Access ACSL study materials, practice contests, and preparation resources for all five divisions — Elementary, Classroom, Junior, Intermediate, and Senior.",
}

const contestNumbers = [1, 2, 3, 4]

const divisions = [
  {
    slug: "elementary",
    name: "Elementary Division",
    desc: "For elementary school students",
    icon: GraduationCap,
  },
  {
    slug: "classroom",
    name: "Classroom Division",
    desc: "Theory-focused, open to all grade levels",
    icon: BookOpen,
  },
  {
    slug: "junior",
    name: "Junior Division",
    desc: "For middle school students",
    icon: Target,
  },
  {
    slug: "intermediate",
    name: "Intermediate Division",
    desc: "For high school students",
    icon: Code2,
  },
]

export default function ResourcesPage() {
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
            <p className="eyebrow eyebrow-light justify-center mb-4">Study &amp; Practice</p>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl text-balance">
              Resources
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-white/85">
              Comprehensive study materials and practice contests to help you
              prepare for ACSL competitions.
            </p>
          </div>
        </div>
      </section>

      {/* Official Study Materials */}
      <section className="pattern-diag-light py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <Card className="glass-hover">
            <CardContent className="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white/60 border border-emerald-600/15 text-primary">
                <BookOpen className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-foreground">
                  Official ACSL Study Materials
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Comprehensive resources from ACSL to master competition topics
                  including algorithms, data structures, and programming.
                </p>
              </div>
              <a
                href="https://www.acsl.org/get-started/study-materials"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 glass-primary rounded-xl px-5 py-2.5 text-sm font-bold text-white"
              >
                Access Materials
                <ExternalLink className="h-4 w-4" />
              </a>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Practice Contests */}
      <section className="relative overflow-hidden bg-primary py-20 sm:py-24">
        <DotField rgb="255, 255, 255" baseAlpha={0.06} />
        <FloatingBits glyphs={["</>", "{ }", "01", ";"]} tone="dark" />
        <div className="relative mx-auto max-w-5xl px-6">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance">
              Practice Contests
            </h2>
            <p className="mt-3 text-base text-white/85">
              Download past practice contests for every division to prepare for
              the upcoming season.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {divisions.map((division) => (
              <Card key={division.slug} className="glass-hover">
                <CardContent className="p-0">
                  <div className="border-b border-emerald-600/10 p-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/60 border border-emerald-600/15 text-primary">
                        <division.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">
                          {division.name}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {division.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col divide-y divide-emerald-600/10">
                    {contestNumbers.map((n) => (
                      <a
                        key={n}
                        href={`https://www.datafiles.acsl.org/samples/contest${n}/${n}${division.slug}.pdf`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-4 text-sm transition-colors hover:bg-white/70"
                      >
                        <span className="flex items-center gap-2 font-medium text-foreground">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          Practice Contest {n}
                        </span>
                        <ExternalLink className="h-4 w-4 text-muted-foreground" />
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Senior Division — no public sample contests */}
            <Card className="glass-hover md:col-span-2">
              <CardContent className="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/60 border border-emerald-600/15 text-primary">
                  <Trophy className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">
                    Senior Division
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    For experienced high school programmers — prepare with the
                    official ACSL study materials and prior-year problems.
                  </p>
                </div>
                <a
                  href="https://www.acsl.org/get-started/study-materials"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 glass-btn rounded-xl px-5 py-2.5 text-sm font-bold text-foreground"
                >
                  Study Materials
                  <ExternalLink className="h-4 w-4" />
                </a>
              </CardContent>
            </Card>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <p className="text-sm text-white/85">
              Ready to put your skills to the test?
            </p>
            <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/schedule"
                className="inline-flex items-center justify-center gap-2 glass-btn rounded-xl px-5 py-2.5 text-sm font-bold text-foreground"
              >
                View Competition Schedule
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
