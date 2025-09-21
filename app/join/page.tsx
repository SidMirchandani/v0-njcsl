"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, School, GraduationCap, CheckCircle, DollarSign, Mail } from "lucide-react"
import { InteractiveBackground } from "@/components/interactive-background"
import { FloatingElements } from "@/components/floating-elements"
import Link from "next/link"

export default function JoinPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <InteractiveBackground />
      <FloatingElements />

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link
              href="/"
              className="flex items-center space-x-2 text-slate-600 hover:text-emerald-600 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Home</span>
            </Link>

            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">NJCSL</span>
            </div>
          </div>
        </div>
      </motion.nav>

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center mb-12"
          >
            <Badge className="mb-6 bg-emerald-50 text-emerald-700 border-emerald-200">
              <School className="w-4 h-4 mr-2" />
              School Partnership Program
            </Badge>

            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">Ready to Get Started?</span>
            </h1>

            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              If you are a school interested in incorporating ACSL Elementary Division (for elementary schools) or
              Classroom Division (for middle schools) into your curriculum, we're here to help! Both divisions are
              offered at the same affordable price.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Card */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="lg:col-span-2"
            >
              <Card className="border-0 shadow-xl glass card-hover">
                <CardHeader className="text-center pb-4">
                  <motion.div
                    className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <Mail className="w-8 h-8 text-white" />
                  </motion.div>
                  <CardTitle className="text-2xl text-slate-900">Contact Our Team</CardTitle>
                  <CardDescription className="text-lg">Email us to start the integration process</CardDescription>
                </CardHeader>
                <CardContent className="text-center space-y-6">
                  <div className="bg-slate-50 rounded-lg p-6">
                    <p className="text-lg text-slate-700 font-medium mb-2">Email us at:</p>
                    <p className="text-2xl font-bold text-emerald-600">contact@njcsl.org</p>
                  </div>

                  <div className="text-left space-y-4">
                    <p className="text-slate-600 font-medium">What happens next:</p>
                    <div className="space-y-3">
                      {[
                        "You will be networked with our team",
                        "We'll help incorporate ACSL exams into your school",
                        "Seamless integration with your existing systems",
                        "Support throughout the entire process",
                      ].map((step, index) => (
                        <motion.div
                          key={step}
                          className="flex items-center space-x-3"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 1 + index * 0.1 }}
                        >
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                          <span className="text-slate-600">{step}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <button
                    className="btn-primary w-full text-lg py-3 rounded-lg font-medium flex items-center justify-center gap-2"
                    onClick={() =>
                      window.open(
                        "mailto:contact@njcsl.org?subject=Interest in Joining NJCSL&body=Hello NJCSL Team,%0D%0A%0D%0AI am interested in incorporating ACSL exams into our school. Please connect me with your team to learn more about the process.%0D%0A%0D%0AThank you!",
                      )
                    }
                  >
                    <Mail className="w-5 h-5" />
                    Send Email Now
                  </button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="space-y-6"
            >
              <Card className="border-0 shadow-lg glass card-hover">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <School className="w-5 h-5 text-emerald-600" />
                    What's Next?
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-sm font-bold">
                      1
                    </div>
                    <div>
                      <p className="font-medium text-slate-800">Application Review</p>
                      <p className="text-sm text-slate-600">We'll review your application within 2-3 business days</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-sm font-bold">
                      2
                    </div>
                    <div>
                      <p className="font-medium text-slate-800">School Coordination</p>
                      <p className="text-sm text-slate-600">We'll connect with your school to set up the program</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-sm font-bold">
                      3
                    </div>
                    <div>
                      <p className="font-medium text-slate-800">Welcome Package</p>
                      <p className="text-sm text-slate-600">Receive your study materials and competition schedule</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid gap-4">
                {[
                  {
                    icon: DollarSign,
                    title: "$16 per Student",
                    description: "Only to cover the official ACSL registration",
                  },
                  {
                    icon: School,
                    title: "$5 to Schools",
                    description: "Schools receive $5 for each participating student",
                  },
                  {
                    icon: CheckCircle,
                    title: "$0 Integration",
                    description: "No cost for school setup and integration",
                  },
                ].map((stat, index) => (
                  <Card key={stat.title} className="border-0 shadow-lg glass card-hover">
                    <CardContent className="p-4 text-center">
                      <stat.icon className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
                      <h3 className="font-bold text-slate-900 text-sm mb-1">{stat.title}</h3>
                      <p className="text-xs text-slate-600">{stat.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
