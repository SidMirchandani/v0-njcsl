import type { Metadata } from "next"
import Link from "next/link"
import type { ReactNode } from "react"
import { ChevronDown, Mail } from "lucide-react"

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about NJCSL: who can join, cost, divisions, contests, teams, Finals, and how to get help.",
}

const REGISTER_URL = "https://forms.gle/hv5LPPbVb1rhn7kt5"
const EMAIL = "contact@njcsl.org"

const linkCls = "font-semibold text-primary underline-offset-4 hover:underline"
const Mailto = () => (
  <a href={`mailto:${EMAIL}`} className={linkCls}>
    {EMAIL}
  </a>
)

type QA = { q: string; a: ReactNode }

const sections: { title: string; items: QA[] }[] = [
  {
    title: "Getting started",
    items: [
      {
        q: "What is NJCSL?",
        a: (
          <>
            The New Jersey Computer Science League is a 501(c)(3) non-profit
            that makes the American Computer Science League (ACSL) free for
            K–12 students across New Jersey.
          </>
        ),
      },
      {
        q: "Who can join?",
        a: (
          <>
            Any New Jersey student in grades K–12. You don&rsquo;t need a
            school team or a teacher sponsor — just{" "}
            <a href={REGISTER_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>
              register
            </a>
            .
          </>
        ),
      },
    ],
  },
  {
    title: "Cost",
    items: [
      {
        q: "How much does it cost?",
        a: (
          <>
            Nothing. Donors cover entry for all four contests, study materials,
            and contest-day support.
          </>
        ),
      },
      {
        q: "Are there any fees at all?",
        a: (
          <>
            Only one: students who qualify for the Finals pay $35 directly to
            ACSL. Need-based help is available — email <Mailto />.
          </>
        ),
      },
    ],
  },
  {
    title: "Divisions",
    items: [
      {
        q: "Which division should I pick?",
        a: (
          <ul className="list-disc space-y-1 pl-5">
            <li><strong>Elementary</strong> — elementary school students starting out in CS</li>
            <li><strong>Classroom</strong> — theory only, open to any grade</li>
            <li><strong>Junior</strong> — middle school</li>
            <li><strong>Intermediate</strong> — high school</li>
          </ul>
        ),
      },
      {
        q: "Can I switch divisions?",
        a: <>No. Your division is set for the season once you register.</>,
      },
      {
        q: "Can I enter more than one division?",
        a: <>No. Each student competes in one division.</>,
      },
    ],
  },
  {
    title: "Contests",
    items: [
      {
        q: "How do contests work?",
        a: (
          <>
            There are four contests a season, all on HackerRank. Each has a
            window — take it any time inside it, before 11:59pm on the last day.
          </>
        ),
      },
      {
        q: "When are the contests?",
        a: (
          <>
            Windows run from October 19 to May 23, and the Finals are May 29.
            Exact dates are on the{" "}
            <Link href="/schedule" className={linkCls}>Schedule</Link> page.
          </>
        ),
      },
      {
        q: "My HackerRank link is no longer working?",
        a: (
          <>
            The link might have expired. Email <Mailto /> with your name and
            division and we&rsquo;ll resend it.
          </>
        ),
      },
    ],
  },
  {
    title: "Teams & Finals",
    items: [
      {
        q: "How are teams formed?",
        a: (
          <>
            NJCSL places registered students on ACSL teams by division. Each
            team holds up to 10 students.
          </>
        ),
      },
      {
        q: "How do I qualify for the Finals?",
        a: (
          <>
            Top scorers across the season are invited by email between May 1
            and May 28. The Finals are on May 29, on HackerRank.
          </>
        ),
      },
    ],
  },
  {
    title: "Preparing",
    items: [
      {
        q: "How do I prepare?",
        a: (
          <>
            The <Link href="/resources" className={linkCls}>Resources</Link> page
            has ACSL sample contests for every division, plus HackerRank
            practice.
          </>
        ),
      },
    ],
  },
  {
    title: "Schools, parents & support",
    items: [
      {
        q: "Can my school partner with NJCSL?",
        a: <>Yes — email <Mailto /> and we&rsquo;ll set it up with you.</>,
      },
      {
        q: "How can I support NJCSL?",
        a: (
          <>
            <Link href="/support" className={linkCls}>Donate</Link> — gifts are
            tax-deductible, and every dollar is visible on our{" "}
            <a href="https://hcb.hackclub.com/njcsl" target="_blank" rel="noopener noreferrer" className={linkCls}>
              public ledger
            </a>{" "}
            through Hack Club.
          </>
        ),
      },
      {
        q: "How do I contact you?",
        a: <>Email <Mailto />. We reply within 2–3 business days.</>,
      },
    ],
  },
]

export default function FAQPage() {
  return (
    <>
      {/* Page Header */}
      <section className="relative overflow-hidden border-b border-border pt-36 pb-20 sm:pt-44 sm:pb-24">
        <div className="texture-grid texture-fade pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p data-reveal className="eyebrow mb-5">Questions</p>
            <h1
              data-reveal
              data-delay="1"
              className="display text-4xl text-foreground sm:text-5xl lg:text-[3.5rem]"
            >
              Frequently Asked Questions
            </h1>
            <p
              data-reveal
              data-delay="2"
              className="measure mt-6 text-lg leading-relaxed text-muted-foreground"
            >
              Everything students, parents, and schools usually ask about
              competing with NJCSL.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ List */}
      <section className="bg-surface border-y border-border py-20 sm:py-24">
        <div className="mx-auto flex max-w-3xl flex-col gap-12 px-6">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 data-reveal className="mb-4 text-xl font-bold text-foreground">
                {section.title}
              </h2>
              <div className="flex flex-col gap-3">
                {section.items.map((item) => (
                  <details
                    key={item.q}
                    className="group glass glass-hover rounded-2xl border border-border"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                      {item.q}
                      <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform duration-200 group-open:rotate-180" />
                    </summary>
                    <div className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                      {item.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}

          {/* CTA */}
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              Still have a question?
            </p>
            <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center justify-center gap-2 glass-primary rounded-xl px-5 py-2.5 text-sm font-bold text-white"
              >
                <Mail className="h-4 w-4" />
                Email Us
              </a>
              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 glass-btn rounded-xl px-5 py-2.5 text-sm font-bold text-foreground"
              >
                Register Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
