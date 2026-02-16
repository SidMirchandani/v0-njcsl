import type { Metadata } from "next"
import { Card, CardContent } from "@/components/ui/card"
import {
  GraduationCap,
  Heart,
  Target,
  Users,
  ExternalLink,
} from "lucide-react"
import { PatternBackground } from "@/components/pattern-background"

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about the New Jersey Computer Science League, our mission, and the team behind NJCSL.",
}

const advisors = [
  {
    name: "Deepika Macherla",
    role: "ACSL Advisor",
    subtitle: "Regulatory Business Analyst",
  },
  {
    name: "Ali Khan",
    role: "Outreach Advisor",
    subtitle: "Lead QA Analyst",
  },
]

const founders = [
  {
    name: "Siddharth Mirchandani",
    role: "Co-Founder & President",
    subtitle: "Edison Academy Magnet School",
  },
  {
    name: "Ansh Shah",
    role: "Co-Founder & Vice President",
    subtitle: "John P. Stevens High School",
  },
]

const directors = [
  {
    name: "Selena Shanker",
    role: "North Jersey Region Director",
    subtitle: "Summit High School",
  },
  {
    name: "TBD",
    role: "Central Jersey Region Director",
    subtitle: "",
  },
  {
    name: "TBD",
    role: "South Jersey Region Director",
    subtitle: "",
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="relative overflow-hidden border-b border-border bg-muted/30 py-16 sm:py-20">
        <PatternBackground pattern="circles" size={80} opacity={0.1} color="var(--primary)" />
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
              About NJCSL
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              A 501(c)(3) non-profit organization dedicated to making computer
              science education accessible for all students across New Jersey.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Our Mission
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                The New Jersey Computer Science League (NJCSL) was founded to
                bridge the gap in access to competitive computer science
                education. We offer ACSL Elementary Division for elementary
                schools and Classroom Division for middle schools, making
                participation accessible and free for all students.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                We believe every student, regardless of their financial
                situation or school affiliation, deserves the opportunity to
                develop computational thinking skills and compete at a high
                level.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: Target,
                  value: "2",
                  label: "ACSL divisions",
                },
                {
                  icon: Heart,
                  value: "Free",
                  label: "Student cost",
                },
                {
                  icon: GraduationCap,
                  value: "$0",
                  label: "School integration",
                },
                {
                  icon: Users,
                  value: "Open",
                  label: "To all NJ students",
                },
              ].map((item) => (
                <Card key={item.label} className="border border-border bg-card">
                  <CardContent className="p-5 text-center">
                    <item.icon className="mx-auto mb-2 h-5 w-5 text-primary" />
                    <span className="block text-2xl font-bold text-foreground">
                      {item.value}
                    </span>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      {item.label}
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What is ACSL */}
      <section className="relative bg-muted/30 py-20 sm:py-24 overflow-hidden">
        <PatternBackground pattern="circles" size={80} opacity={0.1} color="var(--primary)" />
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl text-balance">
              What is ACSL?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              The American Computer Science League (ACSL) is a premier computer
              science competition that challenges students with problems in
              computer science topics including algorithms, data structures, and
              programming. NJCSL brings ACSL competitions to New Jersey students
              through our Elementary Division and Classroom Division programs.
            </p>
            <a
              href="https://www.acsl.org"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              Visit ACSL Official Website
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl text-balance">
              Meet Our Team
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Dedicated students and advisors working to make computer science
              education accessible for all.
            </p>
          </div>

          {/* Advisors */}
          <div className="mx-auto mt-12 max-w-5xl">
            <h3 className="mb-6 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Advisors
            </h3>
            <div className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-2">
              {advisors.map((member) => (
                <Card
                  key={member.name}
                  className="border border-border bg-card text-center"
                >
                  <CardContent className="p-6">
                    <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-primary">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <h4 className="text-base font-semibold text-foreground">
                      {member.name}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-primary">
                      {member.role}
                    </p>
                    {member.subtitle && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        {member.subtitle}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Founders */}
          <div className="mx-auto mt-12 max-w-5xl">
            <h3 className="mb-6 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Founders
            </h3>
            <div className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-2">
              {founders.map((member) => (
                <Card
                  key={member.name}
                  className="border border-border bg-card text-center"
                >
                  <CardContent className="p-6">
                    <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-primary">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <h4 className="text-base font-semibold text-foreground">
                      {member.name}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-primary">
                      {member.role}
                    </p>
                    {member.subtitle && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        {member.subtitle}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Regional Directors */}
          <div className="mx-auto mt-12 max-w-5xl">
            <h3 className="mb-6 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Regional Directors
            </h3>
            <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-3">
              {directors.map((member) => (
                <Card
                  key={member.role}
                  className="border border-border bg-card text-center"
                >
                  <CardContent className="p-6">
                    <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-primary">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <h4 className="text-base font-semibold text-foreground">
                      {member.name}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-primary">
                      {member.role}
                    </p>
                    {member.subtitle && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        {member.subtitle}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fiscal Sponsor */}
      <section className="bg-muted/30 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl">
            <Card className="border border-border bg-card">
              <CardContent className="p-8 sm:p-12">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500">
                    <Heart className="h-7 w-7" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground text-balance">
                    Fiscally Sponsored by Hack Club
                  </h2>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                    We are proud to be fiscally sponsored by Hack Club, a global
                    nonprofit network of high school hackers and makers. This
                    partnership ensures transparency, accountability, and
                    sustainable growth as we expand our reach across New Jersey.
                  </p>
                  <a
                    href="https://hackclub.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground shadow-sm hover:bg-muted transition-colors"
                  >
                    Learn More About Hack Club
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  )
}
