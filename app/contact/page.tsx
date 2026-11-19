import type { Metadata } from "next"
import { Card, CardContent } from "@/components/ui/card"
import {
  Mail,
  School,
  CheckCircle,
  GraduationCap,
  DollarSign,
  ArrowRight,
  Zap,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with NJCSL. Register as a student or partner with us as a school.",
}

const steps = [
  {
    number: "1",
    title: "Application Review",
    description: "We review your inquiry within 2-3 business days.",
  },
  {
    number: "2",
    title: "School Coordination",
    description: "We connect with your school to set up the program.",
  },
  {
    number: "3",
    title: "Welcome Package",
    description: "Receive study materials and competition schedule.",
  },
]

export default function ContactPage() {
  return (
    <>
      {/* Page Header */}
      <section className="relative overflow-hidden border-b border-border pt-36 pb-20 sm:pt-44 sm:pb-24">
        <div className="texture-grid texture-fade pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p data-reveal className="eyebrow mb-5">Contact</p>
            <h1
              data-reveal
              data-delay="1"
              className="display text-4xl text-foreground sm:text-5xl lg:text-[3.5rem]"
            >
              Get in Touch
            </h1>
            <p
              data-reveal
              data-delay="2"
              className="measure mt-6 text-lg leading-relaxed text-muted-foreground"
            >
              Whether you are a student looking to register or a school
              interested in partnering, we are here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Two Paths */}
      <section className="bg-surface border-y border-border py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            {/* Student Registration */}
            <Card className="glass-hover">
              <CardContent className="flex flex-col p-8">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-white/60 border border-emerald-600/15 text-primary">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <h2 className="heading text-xl text-foreground">
                  Register as a Student
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  Join NJCSL as an individual student. No school affiliation
                  required. Register independently and participate in ACSL
                  competitions.
                </p>
                <ul className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    Free registration for all students
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    Full ACSL competition access
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    No cost to participate
                  </li>
                </ul>
                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href="https://forms.gle/hv5LPPbVb1rhn7kt5"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 glass-primary rounded-xl px-5 py-2.5 text-sm font-bold text-white"
                  >
                    <Zap className="h-4 w-4" />
                    Register Now
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* School Partnership */}
            <Card className="glass-hover">
              <CardContent className="flex flex-col p-8">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-white/60 border border-emerald-600/15 text-primary">
                  <School className="h-6 w-6" />
                </div>
                <h2 className="heading text-xl text-foreground">
                  Partner as a School
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  Interested in incorporating ACSL into your curriculum? From
                  Elementary through Intermediate Division, we support schools at
                  every level. We are here to help.
                </p>
                <ul className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    $0 integration cost for schools
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    Full program setup support
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    Ongoing coordination assistance
                  </li>
                </ul>
                <div className="mt-6">
                  <a
                    href="mailto:contact@njcsl.org?subject=Interest in Joining NJCSL&body=Hello NJCSL Team,%0D%0A%0D%0AI am interested in incorporating ACSL exams into our school. Please connect me with your team to learn more about the process.%0D%0A%0D%0AThank you!"
                    className="inline-flex w-full items-center justify-center gap-2 glass-btn rounded-xl px-5 py-2.5 text-sm font-bold text-foreground"
                  >
                    <Mail className="h-4 w-4" />
                    Email Us at contact@njcsl.org
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Process for Schools */}
      <section className="relative overflow-hidden bg-band-deep texture-grid-dark py-20 sm:py-24">
        <div className="relative mx-auto max-w-5xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="heading text-2xl text-white sm:text-3xl">
              How School Partnerships Work
            </h2>
            <p className="mt-3 text-base text-white/70">
              Getting started is simple. Here is what to expect after you reach
              out.
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="text-center">
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-band-deep text-sm font-bold text-primary-foreground">
                  {step.number}
                </div>
                <h3 className="font-semibold text-white">{step.title}</h3>
                <p className="mt-1 text-sm text-white/70">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Contact */}
      <section className="bg-surface border-y border-border py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="heading text-2xl text-foreground">
              Have Questions?
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Reach out to our team directly. We typically respond within 1-2
              business days.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 glass rounded-xl px-6 py-3">
              <Mail className="h-5 w-5 text-primary" />
              <a
                href="mailto:contact@njcsl.org"
                className="text-lg font-semibold text-foreground hover:text-primary transition-colors"
              >
                contact@njcsl.org
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
