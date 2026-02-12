import type { Metadata } from "next"
import {
  Mail,
  School,
  CheckCircle,
  GraduationCap,
  DollarSign,
  ArrowRight,
  ChevronRight,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with NJCSL. Register as a student or partner with us as a school.",
}

const steps = [
  {
    number: "01",
    title: "Application Review",
    description: "We review your inquiry within 2-3 business days.",
  },
  {
    number: "02",
    title: "School Coordination",
    description: "We connect with your school to set up the program.",
  },
  {
    number: "03",
    title: "Welcome Package",
    description: "Receive study materials and competition schedule.",
  },
]

export default function ContactPage() {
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
              Get Started
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-emerald-50 sm:text-5xl lg:text-6xl text-balance leading-[1.1]">
              Get in Touch
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-emerald-200/80">
              Whether you are a student looking to register or a school
              interested in partnering, we are here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Two Paths */}
      <section className="bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Student Registration */}
            <div className="rounded-2xl border-2 border-emerald-200 bg-card p-8 sm:p-10 flex flex-col">
              <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-900 text-emerald-200">
                <GraduationCap className="h-7 w-7" />
              </div>
              <h2 className="text-2xl font-extrabold text-foreground">
                Register as a Student
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                Join NJCSL as an individual student. No school affiliation
                required. Register independently and participate in ACSL
                competitions.
              </p>
              <ul className="mt-6 flex flex-col gap-3">
                {[
                  "$20 per student registration fee",
                  "Full ACSL competition access",
                  "Need-based fee waivers available",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 shrink-0 text-emerald-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3">
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-900 px-6 py-3.5 text-sm font-semibold text-emerald-50 hover:bg-emerald-800 transition-all"
                >
                  Register Now
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="https://buy.stripe.com/8x200k0DzfPe01bcMn0sU00"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-6 py-3.5 text-sm font-semibold text-foreground hover:bg-stone-100 hover:border-stone-300 transition-all"
                >
                  <DollarSign className="h-4 w-4" />
                  Pay Registration Fee
                </a>
              </div>
            </div>

            {/* School Partnership */}
            <div className="rounded-2xl border border-border bg-card p-8 sm:p-10 flex flex-col">
              <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-stone-100 text-stone-600">
                <School className="h-7 w-7" />
              </div>
              <h2 className="text-2xl font-extrabold text-foreground">
                Partner as a School
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                Interested in incorporating ACSL Elementary Division (for
                elementary schools) or Classroom Division (for middle schools)
                into your curriculum? We are here to help.
              </p>
              <ul className="mt-6 flex flex-col gap-3">
                {[
                  "$0 integration cost for schools",
                  "Full program setup support",
                  "Ongoing coordination assistance",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 shrink-0 text-emerald-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <a
                  href="mailto:contact@njcsl.org?subject=Interest in Joining NJCSL&body=Hello NJCSL Team,%0D%0A%0D%0AI am interested in incorporating ACSL exams into our school. Please connect me with your team to learn more about the process.%0D%0A%0D%0AThank you!"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border px-6 py-3.5 text-sm font-semibold text-foreground hover:bg-stone-100 hover:border-stone-300 transition-all"
                >
                  <Mail className="h-4 w-4" />
                  Email Us at contact@njcsl.org
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process for Schools */}
      <section className="bg-emerald-950 py-24 sm:py-32">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mx-auto max-w-2xl text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400 mb-4">
              The process
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-emerald-50 sm:text-4xl text-balance leading-tight">
              How School Partnerships Work
            </h2>
            <p className="mt-5 text-base text-emerald-200/70">
              Getting started is simple. Here is what to expect after you reach out.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-emerald-800 bg-emerald-900/50 p-7"
              >
                <span className="text-4xl font-extrabold tracking-tight text-emerald-500/40">
                  {step.number}
                </span>
                <h3 className="mt-3 text-lg font-bold text-emerald-50">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-emerald-300/70 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Contact */}
      <section className="bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 mb-4">
              Questions?
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground text-balance leading-tight">
              Reach out directly
            </h2>
            <p className="mt-4 text-base text-muted-foreground">
              We typically respond within 1-2 business days.
            </p>
            <div className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-stone-100 border border-border px-8 py-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                <Mail className="h-5 w-5" />
              </div>
              <a
                href="mailto:contact@njcsl.org"
                className="text-lg font-bold text-foreground hover:text-emerald-800 transition-colors"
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
