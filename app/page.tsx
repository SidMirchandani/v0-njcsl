"use client"

import { useState, useEffect } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import {
  GraduationCap,
  School,
  Trophy,
  BookOpen,
  DollarSign,
  MapPin,
  ExternalLink,
  CheckCircle,
  Sparkles,
  Star,
  Users,
  Zap,
  Heart,
  Brain,
  Target,
} from "lucide-react"
import Link from "next/link"
import { InteractiveBackground } from "@/components/interactive-background"
import { FloatingElements } from "@/components/floating-elements"
import { AnimatedCounter } from "@/components/animated-counter"
import { MagneticButton } from "@/components/magnetic-button"
import { ParallaxSection } from "@/components/parallax-section"

const townships = [
  {
    name: "Princeton",
    schools: ["Princeton Elementary", "Community Park Elementary", "Riverside Elementary"],
    students: 127,
    color: "from-blue-500 to-cyan-500",
    progress: 85,
  },
  {
    name: "West Windsor",
    schools: ["Maurice Hawk Elementary", "Millstone River School", "Thomas Grover Middle"],
    students: 89,
    color: "from-purple-500 to-pink-500",
    progress: 72,
  },
  {
    name: "East Brunswick",
    schools: ["Bowne Elementary", "Central Elementary", "Irwin Elementary"],
    students: 156,
    color: "from-green-500 to-emerald-500",
    progress: 94,
  },
  {
    name: "Edison",
    schools: ["Lincoln Elementary", "Washington Elementary", "Roosevelt Middle"],
    students: 203,
    color: "from-orange-500 to-red-500",
    progress: 88,
  },
  {
    name: "Piscataway",
    schools: ["Arbor Elementary", "Conackamack Middle", "Eisenhower Elementary"],
    students: 94,
    color: "from-indigo-500 to-purple-500",
    progress: 76,
  },
]

const testimonials = [
  {
    name: "Sarah Chen",
    role: "5th Grade Teacher",
    school: "Princeton Elementary",
    content:
      "NJCSL has transformed how we approach computer science education. The materials are excellent and the support is outstanding.",
    avatar: "/placeholder.svg?height=40&width=40",
    rating: 5,
  },
  {
    name: "Michael Rodriguez",
    role: "Parent",
    school: "Edison Township",
    content: "My daughter loves the ACSL competitions. NJCSL made it affordable and accessible for our family.",
    avatar: "/placeholder.svg?height=40&width=40",
    rating: 5,
  },
  {
    name: "Emma Thompson",
    role: "Student",
    school: "West Windsor",
    content: "The programming challenges are so much fun! I've learned so much and made great friends.",
    avatar: "/placeholder.svg?height=40&width=40",
    rating: 5,
  },
]

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("princeton")
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const { scrollYProgress } = useScroll()
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  const totalStudents = townships.reduce((sum, township) => sum + township.students, 0)
  const totalSchools = townships.reduce((sum, township) => sum + township.schools.length, 0)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 relative overflow-hidden">
      <InteractiveBackground />
      <FloatingElements />

      {/* Navigation */}
      <motion.nav
        className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-slate-200/50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
                NJCSL
              </span>
            </motion.div>
            <div className="hidden md:flex items-center space-x-8">
              {["About", "Townships", "Testimonials", "Non-Profit"].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                >
                  <button
                    onClick={() => {
                      const element = document.getElementById(item.toLowerCase().replace(" ", "").replace("-", ""));
                      element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="text-slate-600 hover:text-slate-900 transition-colors relative group"
                  >
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300" />
                  </button>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 }}
              >
                <MagneticButton 
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300"
                  onClick={() => window.open('mailto:contact@njcsl.org?subject=Interest in Joining NJCSL&body=Hello NJCSL Team,%0D%0A%0D%0AI am interested in incorporating ACSL exams into our school. Please connect me with your team to learn more about the process.%0D%0A%0D%0AThank you!')}
                >
                  Get Started
                </MagneticButton>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen flex items-center">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-indigo-50/50 to-purple-50/50"
          style={{ y: backgroundY }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 z-20">
          <div className="text-center">
            <motion.div
              className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 mb-8 border border-slate-200/50 shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-slate-700">Empowering Young Minds in Computer Science</span>
            </motion.div>

            <motion.h1
              className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
                New Jersey
              </span>
              <br />
              <motion.span
                className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
              >
                Computer Science League
              </motion.span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Making ACSL participation accessible and affordable for elementary and middle school students across New
              Jersey
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <MagneticButton
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg px-8 py-3 shadow-xl hover:shadow-2xl transition-all duration-300"
                onClick={() => window.open('mailto:contact@njcsl.org?subject=Interest in Joining NJCSL&body=Hello NJCSL Team,%0D%0A%0D%0AI am interested in incorporating ACSL exams into our school. Please connect me with your team to learn more about the process.%0D%0A%0D%0AThank you!')}
              >
                <Zap className="w-5 h-5 mr-2" />
                Join NJCSL Today
              </MagneticButton>
              <MagneticButton
                size="lg"
                variant="outline"
                className="text-lg px-8 py-3 border-slate-300 hover:bg-slate-50 bg-white/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <BookOpen className="w-5 h-5 mr-2" />
                Learn More
              </MagneticButton>
            </motion.div>

            <motion.div
              className="grid grid-cols-3 gap-8 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <Card className="border-0 shadow-xl bg-white/70 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <motion.div className="text-3xl font-bold text-slate-900 mb-2" whileHover={{ scale: 1.1 }}>
                    <AnimatedCounter end={totalStudents} suffix="+" />
                  </motion.div>
                  <div className="text-slate-600 flex items-center justify-center">
                    <Users className="w-4 h-4 mr-1" />
                    Students
                  </div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-xl bg-white/70 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <motion.div className="text-3xl font-bold text-slate-900 mb-2" whileHover={{ scale: 1.1 }}>
                    <AnimatedCounter end={totalSchools} />
                  </motion.div>
                  <div className="text-slate-600 flex items-center justify-center">
                    <School className="w-4 h-4 mr-1" />
                    Partner Schools
                  </div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-xl bg-white/70 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <motion.div className="text-3xl font-bold text-slate-900 mb-2" whileHover={{ scale: 1.1 }}>
                    <AnimatedCounter end={5} />
                  </motion.div>
                  <div className="text-slate-600 flex items-center justify-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    Townships
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <ParallaxSection>
        <section id="about" className="py-24 bg-white/50 backdrop-blur-sm relative z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Why Choose NJCSL?</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                We believe every student should have access to quality computer science education, regardless of their
                financial situation.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: DollarSign,
                  title: "Cost-Effective",
                  description:
                    "Participate in ACSL competitions without the high costs typically associated with external programs.",
                  color: "from-green-500 to-emerald-500",
                  delay: 0,
                },
                {
                  icon: BookOpen,
                  title: "Study Materials",
                  description:
                    "Comprehensive study materials and resources designed specifically for ACSL Elementary and Classroom Divisions.",
                  color: "from-blue-500 to-cyan-500",
                  delay: 0.2,
                },
                {
                  icon: School,
                  title: "School Integration",
                  description:
                    "Seamlessly integrate ACSL participation into your school's curriculum with our partnership program.",
                  color: "from-purple-500 to-pink-500",
                  delay: 0.4,
                },
                {
                  icon: Trophy,
                  title: "Competition Ready",
                  description:
                    "Prepare students for success in ACSL competitions with our proven curriculum and practice materials.",
                  color: "from-orange-500 to-red-500",
                  delay: 0.6,
                },
                {
                  icon: Brain,
                  title: "Critical Thinking",
                  description:
                    "Develop problem-solving skills and computational thinking through engaging challenges and activities.",
                  color: "from-indigo-500 to-purple-500",
                  delay: 0.8,
                },
                {
                  icon: Target,
                  title: "Personalized Learning",
                  description:
                    "Tailored instruction and support to meet each student's individual learning needs and pace.",
                  color: "from-pink-500 to-rose-500",
                  delay: 1.0,
                },
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: feature.delay }}
                  viewport={{ once: true }}
                >
                  <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 group bg-white/70 backdrop-blur-sm h-full">
                    <CardHeader>
                      <motion.div
                        className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center mb-4 shadow-lg`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      >
                        <feature.icon className="w-6 h-6 text-white" />
                      </motion.div>
                      <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">
                        {feature.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base leading-relaxed">{feature.description}</CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Townships Section */}
      <ParallaxSection>
        <section
          id="townships"
          className="py-24 bg-gradient-to-br from-slate-50/50 to-white/50 backdrop-blur-sm relative z-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Partner Townships</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                NJCSL proudly serves students across five townships in New Jersey, partnering with local schools to
                bring quality computer science education to every community.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-5 mb-8 bg-white/70 backdrop-blur-sm shadow-lg">
                  {townships.map((township) => (
                    <TabsTrigger
                      key={township.name.toLowerCase().replace(" ", "")}
                      value={township.name.toLowerCase().replace(" ", "")}
                      className="data-[state=active]:bg-white data-[state=active]:shadow-lg transition-all duration-300"
                    >
                      {township.name}
                    </TabsTrigger>
                  ))}
                </TabsList>

                {townships.map((township) => (
                  <TabsContent
                    key={township.name.toLowerCase().replace(" ", "")}
                    value={township.name.toLowerCase().replace(" ", "")}
                    className="mt-0"
                  >
                    <Card className="border-0 shadow-2xl overflow-hidden bg-white/80 backdrop-blur-sm">
                      <motion.div
                        className={`h-2 bg-gradient-to-r ${township.color}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                      />
                      <CardHeader className="pb-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <motion.div
                              className={`w-12 h-12 bg-gradient-to-br ${township.color} rounded-lg flex items-center justify-center shadow-lg`}
                              whileHover={{ scale: 1.1, rotate: 5 }}
                            >
                              <MapPin className="w-6 h-6 text-white" />
                            </motion.div>
                            <div>
                              <CardTitle className="text-2xl">{township.name} Township</CardTitle>
                              <CardDescription className="text-base">
                                {township.students} students across {township.schools.length} partner schools
                              </CardDescription>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge variant="secondary" className="text-lg px-3 py-1 mb-2">
                              {township.students} Students
                            </Badge>
                            <div className="w-32">
                              <div className="flex justify-between text-sm text-slate-600 mb-1">
                                <span>Engagement</span>
                                <span>{township.progress}%</span>
                              </div>
                              <Progress value={township.progress} className="h-2" />
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid md:grid-cols-3 gap-4">
                          {township.schools.map((school, index) => (
                            <motion.div
                              key={index}
                              className="flex items-center space-x-2 p-3 bg-slate-50/70 backdrop-blur-sm rounded-lg hover:bg-slate-100/70 transition-all duration-300 group cursor-pointer"
                              whileHover={{ scale: 1.02, x: 5 }}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                            >
                              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 group-hover:scale-110 transition-transform" />
                              <span className="text-slate-700 font-medium">{school}</span>
                            </motion.div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                ))}
              </Tabs>
            </motion.div>
          </div>
        </section>
      </ParallaxSection>

      {/* Testimonials Section */}
      <ParallaxSection>
        <section id="testimonials" className="py-24 bg-white/50 backdrop-blur-sm relative z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">What People Say</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Hear from teachers, parents, and students who have experienced the NJCSL difference.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm h-full">
                    <CardHeader>
                      <div className="flex items-center space-x-3 mb-4">
                        <Avatar className="ring-2 ring-blue-100">
                          <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                          <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white">
                            {testimonial.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                          <CardDescription>
                            {testimonial.role} • {testimonial.school}
                          </CardDescription>
                        </div>
                      </div>
                      <div className="flex space-x-1">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-600 italic leading-relaxed">"{testimonial.content}"</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Non-Profit Section */}
      <ParallaxSection>
        <section
          id="nonprofit"
          className="py-24 bg-gradient-to-br from-slate-50/50 to-white/50 backdrop-blur-sm relative z-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                className="inline-flex items-center space-x-2 bg-green-50/80 backdrop-blur-sm rounded-full px-4 py-2 mb-8 shadow-lg"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Trophy className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-green-800">501(c)(3) Non-Profit Organization</span>
              </motion.div>

              <motion.h2
                className="text-3xl md:text-4xl font-bold text-slate-900 mb-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Committed to Educational Excellence
              </motion.h2>

              <motion.p
                className="text-xl text-slate-600 mb-8 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                NJCSL operates as a 501(c)(3) non-profit organization, ensuring that our mission remains focused on
                providing accessible computer science education to all students, regardless of their economic
                background.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="border-0 shadow-2xl bg-gradient-to-br from-slate-50/80 to-white/80 backdrop-blur-sm overflow-hidden">
                  <CardContent className="p-8">
                    <div className="flex items-center justify-center space-x-4 mb-6">
                      <motion.div
                        className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center shadow-xl"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        <Heart className="w-8 h-8 text-white" />
                      </motion.div>
                      <div className="text-left">
                        <h3 className="text-2xl font-bold text-slate-900">Fiscally Sponsored by</h3>
                        <p className="text-xl text-slate-600">Hack Club</p>
                      </div>
                    </div>

                    <p className="text-slate-600 mb-6 leading-relaxed">
                      We are proud to be fiscally sponsored by Hack Club, a global nonprofit network of high school
                      hackers and makers. This partnership ensures transparency, accountability, and sustainable growth
                      as we expand our reach across New Jersey.
                    </p>

                    <MagneticButton
                      variant="outline"
                      className="border-slate-300 hover:bg-slate-50 bg-white/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <Link
                        href="https://hackclub.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center"
                      >
                        Learn More About Hack Club
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </Link>
                    </MagneticButton>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Footer */}
      <footer className="bg-slate-900/95 backdrop-blur-sm text-white py-12 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="flex flex-col md:flex-row justify-between items-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">NJCSL</span>
            </div>

            <div className="text-center md:text-right">
              <p className="text-slate-400 mb-2">© 2024 New Jersey Computer Science League</p>
              <p className="text-slate-500 text-sm">
                A 501(c)(3) non-profit organization fiscally sponsored by Hack Club
              </p>
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  )
}
