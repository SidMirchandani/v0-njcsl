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
      <section className="border-b border-border bg-muted/30 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
              Get in Touch
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Whether you are a student looking to register or a school
              interested in partnering, we are here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Two Paths */}
      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            {/* Student Registration */}
            <Card className="border-2 border-primary/20 bg-card">
              <CardContent className="flex flex-col p-8">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-secondary text-primary">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-bold text-foreground">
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
                    $20 per student registration fee
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    Full ACSL competition access
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    Need-based fee waivers available
                  </li>
                </ul>
                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors"
                  >
                    <Zap className="h-4 w-4" />
                    Register Now
                  </a>
                  <a
                    href="https://buy.stripe.com/8x200k0DzfPe01bcMn0sU00"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground shadow-sm hover:bg-muted transition-colors"
                  >
                    <DollarSign className="h-4 w-4" />
                    Pay Registration Fee
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* School Partnership */}
            <Card className="border border-border bg-card">
              <CardContent className="flex flex-col p-8">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-secondary text-primary">
                  <School className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-bold text-foreground">
                  Partner as a School
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  Interested in incorporating ACSL Elementary Division (for
                  elementary schools) or Classroom Division (for middle schools)
                  into your curriculum? We are here to help.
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
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground shadow-sm hover:bg-muted transition-colors"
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
      <section className="bg-muted/30 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl text-balance">
              How School Partnerships Work
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Getting started is simple. Here is what to expect after you reach
              out.
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="text-center">
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {step.number}
                </div>
                <h3 className="font-semibold text-foreground">{step.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Contact */}
      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-foreground text-balance">
              Have Questions?
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Reach out to our team directly. We typically respond within 1-2
              business days.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-6 py-3">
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
