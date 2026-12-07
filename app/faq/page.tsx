import type { Metadata } from "next"
import Link from "next/link"
import type { ReactNode } from "react"
import { ChevronDown, Mail } from "lucide-react"
import { FaqDeepLinks, CopyQuestionLink } from "@/components/faq-deep-links"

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

type QA = { id: string; q: string; a: ReactNode }

const sections: { title: string; items: QA[] }[] = [
  {
    title: "Getting started",
    items: [
      {
        id: "what-is-njcsl",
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
        id: "who-can-join",
        q: "Who can join?",
        a: (
          <>
            Any New Jersey student in grades K–12. You don&rsquo;t need a
            school team or a teacher sponsor. Just{" "}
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
        id: "cost",
        q: "How much does it cost?",
        a: (
          <>
            Nothing. Donors cover entry for all four contests, study materials,
            and contest-day support.
          </>
        ),
      },
      {
        id: "fees",
        q: "Are there any fees at all?",
        a: (
          <>
            Only one: students who qualify for the Finals pay $35 directly to
            ACSL. Need-based help is available. Email <Mailto />.
          </>
        ),
      },
    ],
  },
  {
    title: "Divisions",
    items: [
      {
        id: "divisions",
        q: "Which division should I pick?",
        a: (
          <ul className="list-disc space-y-1 pl-5">
            <li><strong>Elementary</strong>: elementary school students starting out in CS</li>
            <li><strong>Classroom</strong>: theory only, open to any grade</li>
            <li><strong>Junior</strong>: middle school</li>
            <li><strong>Intermediate</strong>: high school</li>
          </ul>
        ),
      },
      {
        id: "switch-division",
        q: "Can I switch divisions?",
        a: <>No. Your division is set for the season once you register.</>,
      },
      {
        id: "multiple-divisions",
        q: "Can I enter more than one division?",
        a: <>No. Each student competes in one division.</>,
      },
    ],
  },
  {
    title: "Contests",
    items: [
      {
        id: "how-contests-work",
        q: "How do contests work?",
        a: (
          <>
            There are four contests a season, all on HackerRank. Each has a
            window, and you can take it any time before 11:59pm on the last day.
          </>
        ),
      },
      {
        id: "contest-dates",
        q: "When are the contests?",
        a: (
          <>
            Windows run from October 19 to May 23, and the Finals are May 29.
            Exact dates, including NJCSL&rsquo;s earlier deadline for Contest
            #1, are on the{" "}
            <Link href="/schedule" className={linkCls}>Schedule</Link> page.
          </>
        ),
      },
      {
        id: "early-deadline",
        q: "Why is NJCSL's Contest #1 deadline earlier than ACSL's?",
        a: (
          <>
            NJCSL is free, so many students sign up, but team spots are
            limited and some students who register never take a contest. For
            Contest #1 only, NJCSL sets an earlier deadline. If a student
            hasn&rsquo;t taken Contest #1 by then, we may give their spot to a
            student on the waitlist, who still has time to compete before
            ACSL&rsquo;s official deadline. For Contests #2&ndash;#4,
            ACSL&rsquo;s official deadlines apply.
          </>
        ),
      },
      {
        id: "hackerrank-link",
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
        id: "teams",
        q: "How are teams formed?",
        a: (
          <>
            NJCSL places registered students on ACSL teams by division. Each
            team holds up to 10 students.
          </>
        ),
      },
      {
        id: "finals",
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
        id: "prepare",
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
        id: "school-partner",
        q: "Can my school partner with NJCSL?",
        a: <>Yes. Email <Mailto /> and we&rsquo;ll set it up with you.</>,
      },
      {
        id: "support",
        q: "How can I support NJCSL?",
        a: (
          <>
            <Link href="/support" className={linkCls}>Donate</Link>. Gifts are
            tax-deductible, and every dollar is visible on our{" "}
            <a href="https://hcb.hackclub.com/njcsl" target="_blank" rel="noopener noreferrer" className={linkCls}>
              public ledger
            </a>{" "}
            through Hack Club.
          </>
        ),
      },
      {
        id: "contact",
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

      <FaqDeepLinks />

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
                    key={item.id}
                    id={item.id}
                    className="group glass glass-hover scroll-mt-28 rounded-2xl border border-border target:border-primary"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                      {item.q}
                      <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform duration-200 group-open:rotate-180" />
                    </summary>
                    <div className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                      {item.a}
                      <div className="mt-4">
                        <CopyQuestionLink id={item.id} />
                      </div>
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
