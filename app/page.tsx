import Link from "next/link"
import {
  ArrowRight,
  BookOpen,
  DollarSign,
  GraduationCap,
  School,
  Target,
  Trophy,
  Users,
  CheckCircle,
  Zap,
  Heart,
  ExternalLink,
  Sparkles,
  Code2,
  Terminal,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const stats = [
  { label: "ACSL Divisions", value: "2", icon: Trophy },
  { label: "Cost per Student", value: "Free", icon: DollarSign },
  { label: "NJ-Based", value: "100%", icon: School },
  { label: "Non-Profit", value: "501(c)(3)", icon: Users },
]

const features = [
  {
    icon: DollarSign,
    title: "Free Access",
    description:
      "Participate in ACSL competitions at no cost. We believe financial barriers should never prevent students from competing.",
    href: "/schedule",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    icon: BookOpen,
    title: "Study Materials",
    description:
      "Comprehensive study materials and resources designed specifically for ACSL Elementary and Classroom Divisions.",
    href: "/resources",
    gradient: "from-teal-500 to-cyan-500",
  },
  {
    icon: Target,
    title: "Independent Registration",
    description:
      "Register as an individual student without needing school affiliation. Join NJCSL independently and compete.",
    href: "/contact",
    gradient: "from-cyan-500 to-emerald-500",
  },
]

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/50 via-background to-background pt-20">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Grid pattern */}
          <div 
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(to right, #059669 1px, transparent 1px), linear-gradient(to bottom, #059669 1px, transparent 1px)`,
              backgroundSize: '60px 60px'
            }}
          />
          
          {/* Floating shapes */}
          <div className="absolute top-20 left-[10%] w-72 h-72 bg-gradient-to-br from-primary/20 to-emerald-300/20 rounded-full blur-3xl animate-float" />
          <div className="absolute top-40 right-[15%] w-96 h-96 bg-gradient-to-br from-teal-300/15 to-cyan-300/15 rounded-full blur-3xl animate-float-delayed" />
          <div className="absolute bottom-20 left-[20%] w-64 h-64 bg-gradient-to-br from-emerald-400/10 to-primary/10 rounded-full blur-3xl animate-pulse-glow" />
          
          {/* Code decoration */}
          <div className="absolute top-32 right-[8%] hidden lg:flex items-center gap-2 px-4 py-2 rounded-xl bg-white/80 border border-slate-200/50 shadow-lg backdrop-blur-sm animate-float opacity-60">
            <Terminal className="h-4 w-4 text-primary" />
            <code className="text-xs font-mono text-slate-600">while(learning) {"{"} grow() {"}"}</code>
          </div>
          
          <div className="absolute bottom-40 left-[5%] hidden lg:flex items-center gap-2 px-4 py-2 rounded-xl bg-white/80 border border-slate-200/50 shadow-lg backdrop-blur-sm animate-float-delayed opacity-60">
            <Code2 className="h-4 w-4 text-primary" />
            <code className="text-xs font-mono text-slate-600">{"<Student />"}</code>
          </div>
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:py-40">
          <div className="mx-auto max-w-3xl text-center">
            {/* Badge */}
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/80 backdrop-blur-sm px-5 py-2 text-sm font-semibold text-primary shadow-lg shadow-primary/5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
              </span>
              501(c)(3) Non-Profit Organization
              <Sparkles className="h-4 w-4" />
            </div>

            {/* Main heading */}
            <h1 className="text-4xl font-black tracking-tight text-foreground sm:text-6xl lg:text-7xl text-balance leading-[1.1]">
              New Jersey{" "}
              <span className="relative">
                <span className="bg-gradient-to-r from-primary via-emerald-500 to-teal-500 bg-clip-text text-transparent">
                  Computer Science
                </span>
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary/20" viewBox="0 0 200 8" preserveAspectRatio="none">
                  <path d="M0 7 Q50 0, 100 4 T200 3" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round"/>
                </svg>
              </span>{" "}
              League
            </h1>

            {/* Subtitle */}
            <p className="mt-8 text-lg leading-relaxed text-muted-foreground sm:text-xl max-w-2xl mx-auto">
              Making ACSL participation accessible and free for elementary
              and middle school students across New Jersey.
            </p>

            {/* CTA buttons */}
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-emerald-600 px-8 py-4 text-base font-bold text-white shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Zap className="relative h-5 w-5" />
                <span className="relative">Join NJCSL Today</span>
              </a>
              <Link
                href="/about"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 bg-white/80 backdrop-blur-sm px-8 py-4 text-base font-bold text-foreground shadow-lg hover:border-primary/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                Learn More
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative z-10 -mt-8 mx-auto max-w-5xl px-6">
        <div className="rounded-3xl border border-slate-200/80 bg-white/90 backdrop-blur-xl p-8 shadow-2xl shadow-slate-900/5 glow-primary">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div 
                key={stat.label} 
                className="group flex flex-col items-center text-center"
              >
                <div className="mb-4 rounded-2xl bg-gradient-to-br from-primary/10 to-emerald-500/10 p-3 text-primary ring-1 ring-primary/10 group-hover:ring-primary/30 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300">
                  <stat.icon className="h-6 w-6" />
                </div>
                <span className="text-3xl font-black tracking-tight text-foreground sm:text-4xl">
                  {stat.value}
                </span>
                <span className="mt-1 text-xs font-semibold text-muted-foreground uppercase tracking-widest">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What is ACSL */}
      <section className="bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/5 px-4 py-1.5 text-sm font-semibold text-primary mb-4">
              <BookOpen className="h-4 w-4" />
              About the Competition
            </div>
            <h2 className="text-3xl font-black tracking-tight text-foreground sm:text-5xl text-balance">
              What is ACSL?
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              The American Computer Science League (ACSL) is a premier computer
              science competition that challenges students with problems in
              algorithms, data structures, and programming. NJCSL brings these
              competitions to New Jersey students through our Elementary Division
              and Classroom Division programs.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose NJCSL */}
      <section className="relative bg-gradient-to-b from-slate-50 to-white border-y border-slate-100 py-24 sm:py-32 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-br from-primary/5 to-transparent rounded-full blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary mb-4">
              <Sparkles className="h-4 w-4" />
              Why We&apos;re Different
            </div>
            <h2 className="text-3xl font-black tracking-tight text-foreground sm:text-5xl text-balance">
              Why Choose NJCSL?
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              We believe every student should have access to quality computer
              science education, regardless of their financial situation.
            </p>
          </div>
          
          <div className="mx-auto mt-16 grid max-w-5xl gap-6 md:grid-cols-3">
            {features.map((feature, index) => (
              <Link key={feature.title} href={feature.href} className="group">
                <Card className="relative h-full overflow-hidden border-0 bg-white shadow-lg shadow-slate-900/5 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2">
                  {/* Gradient top border */}
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  
                  <CardContent className="p-8">
                    <div className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.gradient} text-white shadow-lg shadow-primary/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                      <feature.icon className="h-7 w-7" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                    <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      Learn more
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="relative bg-white py-24 sm:py-32 overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-primary/10 to-emerald-300/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-teal-300/10 to-primary/10 rounded-full blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary mb-4">
              <DollarSign className="h-4 w-4" />
              Pricing
            </div>
            <h2 className="text-3xl font-black tracking-tight text-foreground sm:text-5xl text-balance">
              Free for All Students
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              No school affiliation required. Individual students can sign up
              directly at no cost.
            </p>
          </div>
          
          <div className="mx-auto mt-16 max-w-md">
            <Card className="relative overflow-hidden border-0 bg-white shadow-2xl shadow-primary/10 ring-2 ring-primary/20">
              {/* Animated gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-emerald-500/5" />
              
              {/* Badge */}
              <div className="absolute -top-px left-1/2 -translate-x-1/2">
                <div className="rounded-b-2xl bg-gradient-to-r from-primary to-emerald-600 px-6 py-2 text-xs font-bold uppercase tracking-widest text-white shadow-lg">
                  Our Treat
                </div>
              </div>
              
              <CardContent className="relative p-10 pt-14 text-center">
                <div className="mb-4 inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary/10 to-emerald-500/10 text-primary ring-2 ring-primary/10">
                  <DollarSign className="h-10 w-10" />
                </div>
                <h3 className="mt-4 text-2xl font-bold text-foreground">
                  Student Registration
                </h3>
                <div className="mt-6 flex items-baseline justify-center gap-1">
                  <span className="text-6xl font-black tracking-tight bg-gradient-to-r from-primary to-emerald-600 bg-clip-text text-transparent">
                    Free
                  </span>
                  <span className="text-sm font-medium text-muted-foreground">/ forever</span>
                </div>
                
                <ul className="mt-10 space-y-4 text-left">
                  {[
                    "Full ACSL competition access",
                    "Study materials included",
                    "No school affiliation needed",
                    "Completely free to join",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-base text-muted-foreground">
                      <div className="flex-shrink-0 rounded-full bg-gradient-to-br from-primary to-emerald-600 p-1 text-white">
                        <CheckCircle className="h-4 w-4" />
                      </div>
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
                
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-10 inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-primary to-emerald-600 px-6 py-4 text-base font-bold text-white shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 hover:scale-[1.02] transition-all duration-300"
                >
                  Register Now
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Non-Profit Banner */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-24 sm:py-32 border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl">
            <Card className="overflow-hidden border-0 bg-white shadow-2xl shadow-slate-900/5">
              <div className="p-10 sm:p-14 text-center">
                <div className="mb-8 inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-red-50 to-pink-50 text-red-500 shadow-lg shadow-red-500/10 ring-2 ring-red-100">
                  <Heart className="h-10 w-10 fill-current" />
                </div>
                <h2 className="text-3xl font-black text-foreground sm:text-4xl text-balance">
                  Committed to Educational Excellence
                </h2>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <span className="rounded-full bg-gradient-to-r from-primary/10 to-emerald-500/10 px-5 py-2 text-sm font-bold text-primary ring-1 ring-primary/20">
                    501(c)(3) Non-Profit
                  </span>
                  <span className="rounded-full bg-gradient-to-r from-primary/10 to-emerald-500/10 px-5 py-2 text-sm font-bold text-primary ring-1 ring-primary/20">
                    NJ Based
                  </span>
                </div>
                <p className="mt-8 text-lg leading-relaxed text-muted-foreground max-w-2xl mx-auto">
                  NJCSL is fiscally sponsored by Hack Club, a global nonprofit
                  network of high school hackers and makers. This partnership
                  ensures transparency, accountability, and sustainable growth
                  as we expand our reach across New Jersey.
                </p>
                <div className="mt-10">
                  <a
                    href="https://hackclub.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-6 py-3 text-sm font-bold text-foreground shadow-lg hover:border-primary/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                  >
                    Learn More About Hack Club
                    <ExternalLink className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-emerald-600 to-teal-600 py-24 sm:py-32">
        {/* Background pattern */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div 
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: '32px 32px'
            }}
          />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-4xl font-black tracking-tight text-white sm:text-6xl text-balance">
            Ready to get started?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/90 font-medium">
            Join students across New Jersey in building their
            computer science skills through ACSL competitions.
          </p>
          <div className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-white px-10 py-5 text-lg font-bold text-primary shadow-2xl shadow-black/20 hover:bg-slate-50 hover:scale-105 hover:-translate-y-1 transition-all duration-300"
            >
              <GraduationCap className="h-6 w-6" />
              Register as a Student
            </a>
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-3 rounded-2xl border-2 border-white/40 bg-white/10 backdrop-blur-sm px-10 py-5 text-lg font-bold text-white hover:bg-white/20 hover:border-white/60 hover:scale-105 hover:-translate-y-1 transition-all duration-300"
            >
              Partner as a School
              <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
