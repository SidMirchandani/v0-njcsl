import type { Metadata } from "next"
import Link from "next/link"
import {
  BookOpen,
  Trophy,
  GraduationCap,
  ExternalLink,
  ArrowRight,
  FileText,
  Download,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Access ACSL study materials, practice contests, and preparation resources for Classroom and Elementary divisions.",
}

const classroomContests = [
  { name: "Practice Contest 1", url: "https://www.datafiles.acsl.org/samples/contest1/1classroom.pdf" },
  { name: "Practice Contest 2", url: "https://www.datafiles.acsl.org/samples/contest2/2classroom.pdf" },
  { name: "Practice Contest 3", url: "https://www.datafiles.acsl.org/samples/contest3/3classroom.pdf" },
  { name: "Practice Contest 4", url: "https://www.datafiles.acsl.org/samples/contest4/4classroom.pdf" },
]

const elementaryContests = [
  { name: "Practice Contest 1", url: "https://www.datafiles.acsl.org/samples/contest1/1elementary.pdf" },
  { name: "Practice Contest 2", url: "https://www.datafiles.acsl.org/samples/contest2/2elementary.pdf" },
  { name: "Practice Contest 3", url: "https://www.datafiles.acsl.org/samples/contest3/3elementary.pdf" },
  { name: "Practice Contest 4", url: "https://www.datafiles.acsl.org/samples/contest4/4elementary.pdf" },
]

export default function ResourcesPage() {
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
              Preparation
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-emerald-50 sm:text-5xl lg:text-6xl text-balance leading-[1.1]">
              Resources
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-emerald-200/80">
              Comprehensive study materials and practice contests to help you
              prepare for ACSL competitions.
            </p>
          </div>
        </div>
      </section>

      {/* Official Study Materials */}
      <section className="bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-2xl border-2 border-emerald-200 bg-card p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-900 text-emerald-200">
              <BookOpen className="h-7 w-7" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-foreground">
                Official ACSL Study Materials
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                Comprehensive resources from ACSL to master competition topics
                including algorithms, data structures, and programming.
              </p>
            </div>
            <a
              href="https://www.acsl.org/get-started/study-materials"
              target="_blank"
              rel="noopener noreferrer"
              className="group shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-900 px-6 py-3 text-sm font-semibold text-emerald-50 hover:bg-emerald-800 transition-all"
            >
              Access Materials
              <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Practice Contests */}
      <section className="bg-stone-100 py-24 sm:py-32">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 mb-4">
              Practice
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl text-balance leading-tight">
              Practice Contests
            </h2>
            <p className="mt-4 text-base text-muted-foreground max-w-xl mx-auto">
              Download past practice contests to prepare for the upcoming season.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Classroom Division */}
            <div className="rounded-2xl bg-card border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-emerald-900 p-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-800 text-emerald-200">
                    <Trophy className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-emerald-50 text-lg">Classroom Division</h3>
                    <p className="text-sm text-emerald-300/70">For middle school students</p>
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
                    className="group flex items-center justify-between p-5 transition-colors hover:bg-stone-50"
                  >
                    <span className="flex items-center gap-3 font-medium text-foreground text-sm">
                      <FileText className="h-4 w-4 text-stone-400 group-hover:text-emerald-600 transition-colors" />
                      {contest.name}
                    </span>
                    <Download className="h-4 w-4 text-stone-400 group-hover:text-emerald-600 transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            {/* Elementary Division */}
            <div className="rounded-2xl bg-card border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-stone-800 p-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-stone-700 text-stone-200">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-stone-50 text-lg">Elementary Division</h3>
                    <p className="text-sm text-stone-300/70">For elementary school students</p>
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
                    className="group flex items-center justify-between p-5 transition-colors hover:bg-stone-50"
                  >
                    <span className="flex items-center gap-3 font-medium text-foreground text-sm">
                      <FileText className="h-4 w-4 text-stone-400 group-hover:text-emerald-600 transition-colors" />
                      {contest.name}
                    </span>
                    <Download className="h-4 w-4 text-stone-400 group-hover:text-emerald-600 transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-14 text-center">
            <p className="text-sm text-muted-foreground">
              Ready to put your skills to the test?
            </p>
            <Link
              href="/schedule"
              className="group mt-4 inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground shadow-sm hover:shadow-md hover:border-stone-300 transition-all"
            >
              View Competition Schedule
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
