"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  School,
  Trophy,
  BookOpen,
  DollarSign,
  ExternalLink,
  CheckCircle,
  Sparkles,
  Star,
  Zap,
  Heart,
  Brain,
  Target,
  Menu,
  X,
  Code,
  ArrowRight,
  GraduationCap,
} from "lucide-react";
import Link from "next/link";
import { InteractiveBackground } from "@/components/interactive-background";
import { FloatingElements } from "@/components/floating-elements";
import { ParallaxSection } from "@/components/parallax-section";

export default function HomePage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const totalStudents = 669;
  const totalSchools = 15;

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <InteractiveBackground />
      <FloatingElements />

      {/* Navigation - Capsule Style */}
      <motion.nav
        className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] w-[75%] min-w-[75%] max-w-7xl"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="glass rounded-full border border-white/20 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.12)] px-6 sm:px-8 py-3">
          <div className="flex justify-between items-center">
            <motion.div
              className="flex items-center space-x-2 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg">
                <Code className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg sm:text-xl font-bold gradient-text">NJCSL</span>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-6 flex-1 justify-center">
              {[
                { label: "Pricing", id: "pricing" },
                { label: "Schedule", id: "schedule" },
                { label: "Practice", id: "practice" },
                { label: "Team", id: "team" },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                >
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="text-slate-600 hover:text-emerald-600 transition-colors relative group cursor-pointer font-medium text-sm"
                  >
                    {item.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-500 to-emerald-600 group-hover:w-full transition-all duration-300" />
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-2 sm:gap-3"
            >
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-4 sm:px-6 py-2 rounded-full font-medium inline-block text-sm"
              >
                Register
              </a>
            </motion.div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[70vh] flex items-center pt-24">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 via-white/50 to-emerald-50/50"
          style={{ y: backgroundY }}
        />

        <div className="relative max-w-6xl mx-auto px-6 py-8 z-20">
          <div className="text-center">
            <motion.div
              className="inline-flex items-center space-x-2 glass rounded-full px-3.5 py-1.5 mb-4 border border-white/20 shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-xs font-medium text-slate-700">
                Empowering Young Minds in Computer Science
              </span>
            </motion.div>

            <motion.h1
              className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-3"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="gradient-text">New Jersey</span>
              <br />
              <span className="text-slate-800">Computer Science League</span>
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-slate-600 mb-5 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              We offer ACSL Elementary Division for elementary schools and
              Classroom Division for middle schools - making ACSL participation
              accessible and affordable across New Jersey
            </motion.p>

            <motion.div
              className="flex justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-base px-7 py-2.5 rounded-lg font-medium flex items-center gap-2 hover:gap-3 transition-all"
              >
                <Zap className="w-4 h-4" />
                Join NJCSL Today
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What is ACSL Section */}
      <ParallaxSection>
        <section id="whatisfacsl" className="py-8 relative z-20">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              className="text-center mb-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
                What is <span className="text-red-600">ACSL</span>?
              </h2>
              <p className="text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
                The American Computer Science League (<span className="text-red-600 font-semibold">ACSL</span>) is a premier computer science competition that challenges students with problems in computer science topics including algorithms, data structures, and programming. We bring <span className="text-red-600 font-semibold">ACSL</span> competitions to New Jersey students through our Elementary Division and Classroom Division programs.
              </p>
            </motion.div>
          </div>
        </section>
      </ParallaxSection>

      {/* Why Choose Section */}
      <ParallaxSection>
        <section id="why-choose" className="py-8 relative z-20">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              className="text-center mb-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
                Why Choose NJCSL?
              </h2>
              <p className="text-base text-slate-600 max-w-2xl mx-auto">
                We believe every student should have access to quality computer
                science education, regardless of their financial situation.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
              {[
                {
                  icon: DollarSign,
                  title: "Cost-Effective",
                  description:
                    "Participate in ACSL competitions without the high costs typically associated with external programs.",
                  color: "from-green-500 to-emerald-500",
                  delay: 0,
                  link: "pricing",
                },
                {
                  icon: BookOpen,
                  title: "Study Materials",
                  description:
                    "Comprehensive study materials and resources designed specifically for ACSL Elementary and Classroom Divisions.",
                  color: "from-blue-500 to-cyan-500",
                  delay: 0.2,
                  link: "practice",
                },
                {
                  icon: Target,
                  title: "Independent Registration",
                  description:
                    "Register as an individual student without needing school affiliation. Join NJCSL independently and participate in ACSL competitions on your own.",
                  color: "from-pink-500 to-rose-500",
                  delay: 0.4,
                  link: "schedule",
                },
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: feature.delay }}
                  viewport={{ once: true }}
                  onClick={() => scrollToSection(feature.link)}
                  whileHover={{ y: -4 }}
                  className="cursor-pointer"
                >
                  <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group glass h-full">
                    <CardHeader className="pb-3">
                      <motion.div
                        className={`w-10 h-10 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center mb-3 shadow-lg`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 10,
                        }}
                      >
                        <feature.icon className="w-5 h-5 text-white" />
                      </motion.div>
                      <CardTitle className="text-lg group-hover:text-emerald-600 transition-colors">
                        {feature.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <CardDescription className="text-sm leading-relaxed">
                        {feature.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Pricing Section */}
      <ParallaxSection>
        <section id="pricing" className="py-8 relative z-20">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              className="text-center mb-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
                Simple, Affordable Pricing
              </h2>
              <p className="text-base text-slate-600 max-w-2xl mx-auto">
                You can sign up as an individual - no school affiliation required! Making ACSL participation accessible for all students with transparent pricing.
              </p>
            </motion.div>

            <div className="max-w-md mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
              >
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 glass h-full relative overflow-hidden">
                  <div className="h-1.5 bg-gradient-to-r from-blue-500 to-cyan-500" />
                  <CardHeader className="text-center pb-3">
                    <motion.div
                      className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <DollarSign className="w-7 h-7 text-white" />
                    </motion.div>
                    <CardTitle className="text-xl">Student Fee</CardTitle>
                    <div className="text-3xl font-bold text-slate-900 mb-1">
                      $20
                    </div>
                    <CardDescription className="text-sm">
                      Per student for full ACSL participation
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center pt-0">
                    <p className="text-slate-600 mb-3 text-sm">
                      Only to cover the official ACSL registration
                    </p>
                    <div className="flex items-center justify-center text-green-600 font-medium text-sm">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Transparent pricing
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            
          </div>
        </section>
      </ParallaxSection>

      {/* Schedule Section */}
      <ParallaxSection>
        <section id="schedule" className="py-8 relative z-20">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              className="text-center mb-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
                2025-2026 ACSL Schedule
              </h2>
              <p className="text-base text-slate-600 max-w-2xl mx-auto">
                Important dates for contests and finals throughout the academic year.
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              <div className="space-y-3">
                {[
                  {
                    dateRange: "Oct 20, 2025 - Jan 11, 2026",
                    event: "ACSL Contest #1",
                    platforms: ["HackerRank"],
                    type: "contest",
                    icon: Trophy,
                    delay: 0,
                  },
                  {
                    dateRange: "Jan 5, 2026 - Mar 1, 2026",
                    event: "ACSL Contest #2",
                    platforms: ["HackerRank"],
                    type: "contest",
                    icon: Trophy,
                    delay: 0.1,
                  },
                  {
                    dateRange: "Feb 2, 2026 - Apr 12, 2026",
                    event: "ACSL Contest #3",
                    platforms: ["HackerRank"],
                    type: "contest",
                    icon: Trophy,
                    delay: 0.2,
                  },
                  {
                    dateRange: "Mar 2, 2026 - May 17, 2026",
                    event: "ACSL Contest #4",
                    platforms: ["HackerRank"],
                    type: "contest",
                    icon: Trophy,
                    delay: 0.3,
                  },
                  {
                    dateRange: "May 23, 2026",
                    event: "ACSL Finals",
                    platforms: ["HackerRank"],
                    type: "finals",
                    icon: Star,
                    delay: 0.4,
                  },
                ].map((item, index) => {
                  const getEventStyles = (type: string) => {
                    switch (type) {
                      case "contest":
                        return {
                          cardBg: "glass border-green-200/50",
                          iconBg: "from-green-500 to-emerald-500",
                        };
                      case "finals":
                        return {
                          cardBg: "glass border-purple-200/50",
                          iconBg: "from-purple-500 to-pink-500",
                        };
                      default:
                        return {
                          cardBg: "glass border-slate-200/50",
                          iconBg: "from-slate-500 to-slate-600",
                        };
                    }
                  };

                  const styles = getEventStyles(item.type);

                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: item.delay }}
                      viewport={{ once: true }}
                      whileHover={{ y: -2 }}
                    >
                      <Card
                        className={`border-0 shadow-lg hover:shadow-xl transition-all duration-300 ${styles.cardBg} overflow-hidden relative group`}
                      >
                        <CardContent className="p-4 relative z-10">
                          <div className="flex items-center space-x-3">
                            <motion.div
                              className={`w-11 h-11 bg-gradient-to-br ${styles.iconBg} rounded-xl flex items-center justify-center shadow-lg flex-shrink-0`}
                              whileHover={{ scale: 1.15, rotate: 10 }}
                              transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 10,
                              }}
                            >
                              <item.icon className="w-5 h-5 text-white" />
                            </motion.div>

                            <div className="flex-1">
                              <h3 className="text-base font-bold text-slate-900 mb-1.5 group-hover:text-emerald-600 transition-colors">
                                {item.event}
                              </h3>
                              <div className="flex flex-col gap-1.5">
                                <div className="flex flex-wrap items-center gap-2">
                                  <div className="inline-flex items-center gap-2 bg-emerald-50 px-2.5 py-1 rounded-full">
                                    <span className="text-sm font-semibold text-emerald-700">
                                      {item.dateRange}
                                    </span>
                                  </div>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                  {item.platforms.map((platform: string) => (
                                    <span
                                      key={platform}
                                      className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-blue-100 text-blue-800"
                                    >
                                      {platform}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>

              <motion.div
                className="text-center mt-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="border-0 shadow-xl glass card-hover">
                  <CardContent className="p-5">
                    <h3 className="text-lg font-bold text-slate-900 mb-3">
                      Important Notes
                    </h3>
                    <div className="space-y-1.5 text-sm text-slate-600">
                      <p>
                        • All contests are conducted on HackerRank
                      </p>
                      <p>
                        • Contest windows allow flexible scheduling within the date range
                      </p>
                      <p>
                        • Finals are completed independently on HackerRank
                      </p>
                      <p>
                        • We support equitable participation through need-based fee waivers
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Practice Materials Section */}
      <ParallaxSection>
        <section id="practice" className="py-8 relative z-20">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              className="text-center mb-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
                Practice Materials
              </h2>
              <p className="text-base text-slate-600 max-w-2xl mx-auto">
                Access comprehensive study materials and practice contests to prepare for ACSL competitions.
              </p>
            </motion.div>

            <div className="max-w-5xl mx-auto space-y-5">
              {/* Study Materials Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 glass card-hover">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <motion.div
                        className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center shadow-lg"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        <BookOpen className="w-7 h-7 text-white" />
                      </motion.div>
                      <div>
                        <CardTitle className="text-2xl">Official Study Materials</CardTitle>
                        <CardDescription className="text-base mt-1">
                          Comprehensive resources to master ACSL topics
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <a
                      href="https://www.acsl.org/get-started/study-materials"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300"
                    >
                      Access Study Materials
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Practice Contests */}
              <div className="grid md:grid-cols-2 gap-8">
                {/* Classroom Division */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 glass h-full card-hover">
                    <div className="h-2 bg-gradient-to-r from-purple-500 to-pink-500" />
                    <CardHeader>
                      <motion.div
                        className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mx-auto mb-4 shadow-lg"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        <Trophy className="w-7 h-7 text-white" />
                      </motion.div>
                      <CardTitle className="text-xl text-center">Classroom Division</CardTitle>
                      <CardDescription className="text-center">
                        Practice contests for middle school students
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {[
                          { name: "Contest 1", url: "https://www.datafiles.acsl.org/samples/contest1/1classroom.pdf" },
                          { name: "Contest 2", url: "https://www.datafiles.acsl.org/samples/contest2/2classroom.pdf" },
                          { name: "Contest 3", url: "https://www.datafiles.acsl.org/samples/contest3/3classroom.pdf" },
                          { name: "Contest 4", url: "https://www.datafiles.acsl.org/samples/contest4/4classroom.pdf" },
                        ].map((contest, index) => (
                          <a
                            key={contest.name}
                            href={contest.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50/50 transition-colors group"
                          >
                            <span className="text-slate-700 font-medium">{contest.name}</span>
                            <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-purple-600 transition-colors" />
                          </a>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Elementary Division */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 glass h-full card-hover">
                    <div className="h-2 bg-gradient-to-r from-green-500 to-emerald-500" />
                    <CardHeader>
                      <motion.div
                        className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center mx-auto mb-4 shadow-lg"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        <GraduationCap className="w-7 h-7 text-white" />
                      </motion.div>
                      <CardTitle className="text-xl text-center">Elementary Division</CardTitle>
                      <CardDescription className="text-center">
                        Practice contests for elementary school students
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {[
                          { name: "Contest 1", url: "https://www.datafiles.acsl.org/samples/contest1/1elementary.pdf" },
                          { name: "Contest 2", url: "https://www.datafiles.acsl.org/samples/contest2/2elementary.pdf" },
                          { name: "Contest 3", url: "https://www.datafiles.acsl.org/samples/contest3/3elementary.pdf" },
                          { name: "Contest 4", url: "https://www.datafiles.acsl.org/samples/contest4/4elementary.pdf" },
                        ].map((contest, index) => (
                          <a
                            key={contest.name}
                            href={contest.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50/50 transition-colors group"
                          >
                            <span className="text-slate-700 font-medium">{contest.name}</span>
                            <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
                          </a>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Meet Our Team Section */}
      <ParallaxSection>
        <section id="team" className="py-8 relative z-20">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              className="text-center mb-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
                Meet Our Team
              </h2>
              <p className="text-base text-slate-600 max-w-2xl mx-auto">
                Dedicated students and advisors working to make computer science
                education accessible for all.
              </p>
            </motion.div>

            {/* Directors */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-slate-900 mb-4 text-center">Directors</h3>
              <div className="grid md:grid-cols-2 gap-5 max-w-3xl mx-auto">
                {[
                  {
                    name: "Ali Khan",
                    role: "Outreach Advisor",
                    school: "President, WeCareBD",
                    color: "from-indigo-500 to-blue-500",
                    delay: 0,
                  },
                  {
                    name: "Deepika Macherla",
                    role: "Adult Supervisor",
                    school: "ENG Assurance Biz Analyst",
                    color: "from-blue-500 to-cyan-500",
                    delay: 0.1,
                  },
                ].map((member) => (
                  <motion.div
                    key={member.name}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: member.delay }}
                    viewport={{ once: true }}
                  >
                    <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 glass h-full card-hover text-center">
                      <CardHeader>
                        <motion.div
                          className={`w-20 h-20 bg-gradient-to-br ${member.color} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 10,
                          }}
                        >
                          <GraduationCap className="w-10 h-10 text-white" />
                        </motion.div>
                        <CardTitle className="text-xl text-slate-900">
                          {member.name}
                        </CardTitle>
                        <CardDescription className="text-emerald-600 font-medium">
                          {member.role}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        {member.school && (
                          <p className="text-slate-600 text-sm">
                            {member.school}
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Founders */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-slate-900 mb-4 text-center">Founders</h3>
              <div className="grid md:grid-cols-2 gap-5 max-w-3xl mx-auto">
                {[
                  {
                    name: "Siddharth Mirchandani",
                    role: "Co-Founder & President",
                    school: "Edison Academy Magnet School",
                    color: "from-emerald-500 to-green-500",
                    delay: 0.2,
                  },
                  {
                    name: "Ansh Shah",
                    role: "Co-Founder & Vice President",
                    school: "John P. Stevens High School",
                    color: "from-purple-500 to-pink-500",
                    delay: 0.3,
                  },
                ].map((member) => (
                  <motion.div
                    key={member.name}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: member.delay }}
                    viewport={{ once: true }}
                  >
                    <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 glass h-full card-hover text-center">
                      <CardHeader>
                        <motion.div
                          className={`w-20 h-20 bg-gradient-to-br ${member.color} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 10,
                          }}
                        >
                          <GraduationCap className="w-10 h-10 text-white" />
                        </motion.div>
                        <CardTitle className="text-xl text-slate-900">
                          {member.name}
                        </CardTitle>
                        <CardDescription className="text-emerald-600 font-medium">
                          {member.role}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        {member.school && (
                          <p className="text-slate-600 text-sm">
                            {member.school}
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Regional Advisors */}
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-4 text-center">Regional Advisors</h3>
              <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
                {[
                  {
                    name: "Selena Shanker",
                    role: "North Jersey",
                    school: "Summit High School",
                    color: "from-rose-500 to-pink-500",
                    delay: 0.4,
                  },
                  {
                    name: "TBD",
                    role: "Central Jersey",
                    school: "",
                    color: "from-amber-500 to-orange-500",
                    delay: 0.5,
                  },
                  {
                    name: "TBD",
                    role: "South Jersey",
                    school: "",
                    color: "from-teal-500 to-cyan-500",
                    delay: 0.6,
                  },
                ].map((member) => (
                  <motion.div
                    key={member.role}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: member.delay }}
                    viewport={{ once: true }}
                  >
                    <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 glass h-full card-hover text-center">
                      <CardHeader>
                        <motion.div
                          className={`w-20 h-20 bg-gradient-to-br ${member.color} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 10,
                          }}
                        >
                          <GraduationCap className="w-10 h-10 text-white" />
                        </motion.div>
                        <CardTitle className="text-xl text-slate-900">
                          {member.name}
                        </CardTitle>
                        <CardDescription className="text-emerald-600 font-medium">
                          {member.role}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        {member.school && (
                          <p className="text-slate-600 text-sm">
                            {member.school}
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Non-Profit Section */}
      <ParallaxSection>
        <section id="nonprofit" className="py-8 relative z-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center">
              <motion.div
                className="inline-flex items-center space-x-2 bg-green-50/80 backdrop-blur-sm rounded-full px-3.5 py-1.5 mb-4 shadow-lg"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Trophy className="w-4 h-4 text-green-600" />
                <span className="text-xs font-medium text-green-800">
                  501(c)(3) Non-Profit Organization
                </span>
              </motion.div>

              <motion.h2
                className="text-2xl md:text-3xl font-bold text-slate-900 mb-3"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Committed to Educational Excellence
              </motion.h2>

              <motion.p
                className="text-base text-slate-600 mb-4 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                NJCSL operates as a 501(c)(3) non-profit organization, ensuring
                that our mission remains focused on providing accessible
                computer science education to all students, regardless of their
                economic background.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="border-0 shadow-2xl glass overflow-hidden card-hover">
                  <CardContent className="p-8">
                    <div className="flex items-center justify-center space-x-4 mb-6">
                      <motion.div
                        className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center shadow-xl"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        <Heart className="w-8 h-8 text-white" />
                      </motion.div>
                      <div className="text-left">
                        <h3 className="text-2xl font-bold text-slate-900">
                          Fiscally Sponsored by
                        </h3>
                        <p className="text-xl text-slate-600">Hack Club</p>
                      </div>
                    </div>

                    <p className="text-slate-600 mb-6 leading-relaxed">
                      We are proud to be fiscally sponsored by Hack Club, a
                      global nonprofit network of high school hackers and
                      makers. This partnership ensures transparency,
                      accountability, and sustainable growth as we expand our
                      reach across New Jersey.
                    </p>

                    <a
                      href="https://hackclub.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 border border-slate-300 hover:bg-slate-50 glass shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer rounded-lg font-medium"
                    >
                      Learn More About Hack Club
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Footer */}
      <footer className="bg-slate-900/95 backdrop-blur-sm text-white py-6 relative z-20">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="flex flex-col md:flex-row justify-between items-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg">
                <Code className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">NJCSL</span>
            </div>

            <div className="text-center md:text-right">
              <p className="text-slate-400 mb-2">
                © 2025 New Jersey Computer Science League
              </p>
              <p className="text-slate-500 text-sm">
                A 501(c)(3) non-profit organization fiscally sponsored by Hack
                Club
              </p>
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
