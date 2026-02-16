import type { Metadata } from "next"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import {
  BookOpen,
  Trophy,
  GraduationCap,
  ExternalLink,
  ArrowRight,
  FileText,
} from "lucide-react"
import { MouseGradientBackground } from "@/components/mouse-gradient-background"

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Access ACSL study materials, practice contests, and preparation resources for Classroom and Elementary divisions.",
}

const classroomContests = [
  {
    name: "Practice Contest 1",
    url: "https://www.datafiles.acsl.org/samples/contest1/1classroom.pdf",
  },
  {
    name: "Practice Contest 2",
    url: "https://www.datafiles.acsl.org/samples/contest2/2classroom.pdf",
  },
  {
    name: "Practice Contest 3",
    url: "https://www.datafiles.acsl.org/samples/contest3/3classroom.pdf",
  },
  {
    name: "Practice Contest 4",
    url: "https://www.datafiles.acsl.org/samples/contest4/4classroom.pdf",
  },
]

const elementaryContests = [
  {
    name: "Practice Contest 1",
    url: "https://www.datafiles.acsl.org/samples/contest1/1elementary.pdf",
  },
  {
    name: "Practice Contest 2",
    url: "https://www.datafiles.acsl.org/samples/contest2/2elementary.pdf",
  },
  {
    name: "Practice Contest 3",
    url: "https://www.datafiles.acsl.org/samples/contest3/3elementary.pdf",
  },
  {
    name: "Practice Contest 4",
    url: "https://www.datafiles.acsl.org/samples/contest4/4elementary.pdf",
  },
]

export default function ResourcesPage() {
  return (
    <>
      {/* Page Header */}
      <MouseGradientBackground className="border-b border-border bg-muted/30">
        <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
              Resources
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Comprehensive study materials and practice contests to help you
              prepare for ACSL competitions.
            </p>
          </div>
        </div>
        </section>
      </MouseGradientBackground>

      {/* Official Study Materials */}
      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <Card className="border-2 border-primary/20 bg-card">
            <CardContent className="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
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
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors"
              >
                Access Materials
                <ExternalLink className="h-4 w-4" />
              </a>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Practice Contests */}
      <MouseGradientBackground className="bg-muted/30">
        <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl text-balance">
              Practice Contests
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Download past practice contests to prepare for the upcoming season.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Classroom Division */}
            <Card className="border border-border bg-card">
              <CardContent className="p-0">
                <div className="border-b border-border bg-muted/50 p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary">
                      <Trophy className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">
                        Classroom Division
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        For middle school students
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col divide-y divide-border">
                  {classroomContests.map((contest) => (
                    <a
                      key={contest.name}
                      href={contest.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 text-sm transition-colors hover:bg-muted/50"
                    >
                      <span className="flex items-center gap-2 font-medium text-foreground">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        {contest.name}
                      </span>
                      <ExternalLink className="h-4 w-4 text-muted-foreground" />
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Elementary Division */}
            <Card className="border border-border bg-card">
              <CardContent className="p-0">
                <div className="border-b border-border bg-muted/50 p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">
                        Elementary Division
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        For elementary school students
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col divide-y divide-border">
                  {elementaryContests.map((contest) => (
                    <a
                      key={contest.name}
                      href={contest.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 text-sm transition-colors hover:bg-muted/50"
                    >
                      <span className="flex items-center gap-2 font-medium text-foreground">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        {contest.name}
                      </span>
                      <ExternalLink className="h-4 w-4 text-muted-foreground" />
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground">
              Ready to put your skills to the test?
            </p>
            <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/schedule"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground shadow-sm hover:bg-muted transition-colors"
              >
                View Competition Schedule
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
        </section>
      </MouseGradientBackground>
    </>
  )
}
