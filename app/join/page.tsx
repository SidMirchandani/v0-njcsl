
"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, Mail, School, Users, CheckCircle, DollarSign } from "lucide-react"
import Link from "next/link"
import { InteractiveBackground } from "@/components/interactive-background"
import { FloatingElements } from "@/components/floating-elements"
import { MagneticButton } from "@/components/magnetic-button"

export const metadata = {
  title: 'NJCSL – Join',
}

export default function JoinPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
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
            <Link href="/" className="flex items-center space-x-2 cursor-pointer">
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
            </Link>
            <Link href="/">
              <MagneticButton variant="outline" className="cursor-pointer">
                Back to Home
              </MagneticButton>
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Main Content */}
      <section className="relative overflow-hidden min-h-screen flex items-center">
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 z-20">
          <div className="text-center">
            <motion.div
              className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 mb-8 border border-slate-200/50 shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <School className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-slate-700">Join the NJCSL Network</span>
            </motion.div>

            <motion.h1
              className="text-4xl md:text-6xl font-bold tracking-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
                Ready to Get Started?
              </span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              If you are a school interested in incorporating ACSL Elementary Division (for elementary schools) or Classroom Division (for middle schools) into your curriculum, we're here to help! Both divisions are offered at the same affordable price.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mb-12"
            >
              <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm overflow-hidden max-w-2xl mx-auto">
                <CardHeader className="text-center pb-4">
                  <motion.div
                    className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <Mail className="w-8 h-8 text-white" />
                  </motion.div>
                  <CardTitle className="text-2xl text-slate-900">Contact Our Team</CardTitle>
                  <CardDescription className="text-lg">
                    Email us to start the integration process
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center space-y-6">
                  <div className="bg-slate-50 rounded-lg p-6">
                    <p className="text-lg text-slate-700 font-medium mb-2">Email us at:</p>
                    <p className="text-2xl font-bold text-blue-600">contact@njcsl.org</p>
                  </div>
                  
                  <div className="text-left space-y-4">
                    <p className="text-slate-600 font-medium">What happens next:</p>
                    <div className="space-y-3">
                      {[
                        "You will be networked with our team",
                        "We'll help incorporate ACSL exams into your school",
                        "Seamless integration with your existing systems",
                        "Support throughout the entire process"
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

                  <MagneticButton
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300 w-full cursor-pointer"
                    onClick={() => window.open('mailto:contact@njcsl.org?subject=Interest in Joining NJCSL&body=Hello NJCSL Team,%0D%0A%0D%0AI am interested in incorporating ACSL exams into our school. Please connect me with your team to learn more about the process.%0D%0A%0D%0AThank you!')}
                  >
                    <Mail className="w-5 h-5 mr-2" />
                    Send Email Now
                  </MagneticButton>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              {[
                {
                  icon: DollarSign,
                  title: "$25 per Student",
                  description: "Way below outside charges for ACSL programs"
                },
                {
                  icon: School,
                  title: "$5 to Schools",
                  description: "Schools receive $5 for each participating student"
                },
                {
                  icon: CheckCircle,
                  title: "$0 Integration",
                  description: "No cost for school setup and integration"
                }
              ].map((stat, index) => (
                <Card key={stat.title} className="border-0 shadow-lg bg-white/70 backdrop-blur-sm">
                  <CardContent className="p-6 text-center">
                    <stat.icon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                    <h3 className="font-bold text-slate-900 mb-2">{stat.title}</h3>
                    <p className="text-sm text-slate-600">{stat.description}</p>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
