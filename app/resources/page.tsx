import type { Metadata } from "next"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { DotField } from "@/components/dot-field"
import {
  BookOpen,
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
    "Access ACSL study materials, practice contests, and preparation resources for all four divisions — Elementary, Classroom, Junior, and Intermediate.",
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
      <section className="relative overflow-hidden border-b border-border pt-36 pb-20 sm:pt-44 sm:pb-24">
        <div className="texture-grid texture-fade pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p data-reveal className="eyebrow mb-5">Study &amp; Practice</p>
            <h1
              data-reveal
              data-delay="1"
              className="display text-4xl text-foreground sm:text-5xl lg:text-[3.5rem]"
            >
              Resources
            </h1>
            <p
              data-reveal
              data-delay="2"
              className="measure mt-6 text-lg leading-relaxed text-muted-foreground"
            >
              Comprehensive study materials and practice contests to help you
              prepare for ACSL competitions.
            </p>
          </div>
        </div>
      </section>

      {/* Official Study Materials */}
      <section className="bg-surface border-y border-border py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <Card className="glass-hover">
            <CardContent className="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white/60 border border-emerald-600/15 text-primary">
                <BookOpen className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <h2 className="heading text-xl text-foreground">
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
      <section className="relative overflow-hidden bg-band-deep texture-grid-dark py-20 sm:py-24">
        <DotField rgb="255, 255, 255" baseAlpha={0.06} />
        <div className="relative mx-auto max-w-5xl px-6">
          <div className="mb-10 text-center">
            <h2 className="heading text-2xl text-white sm:text-3xl">
              Practice Contests
            </h2>
            <p className="mt-3 text-base text-white/85">
              Download past practice contests for every division to prepare for
              the upcoming season.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {divisions.map((division) => (
              <Card
                key={division.slug}
                data-reveal
                data-reveal-group="divisions"
                className="glass-hover"
              >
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
