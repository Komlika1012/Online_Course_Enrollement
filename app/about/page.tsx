"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { BookOpen, Clock, Smartphone, Award, ArrowRight } from "lucide-react"

export default function AboutPage() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  return (
    <div className="pt-24 pb-16">
      {/* Hero Section */}
      <div className="relative h-[40vh] flex items-center justify-center overflow-hidden mb-12">
        <div
          className="absolute inset-0 z-0 w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: "url('/media/study-workspace.jpeg')",
            backgroundBlendMode: "overlay",
            backgroundColor: "rgba(0,0,0,0.7)",
          }}
        />

        <div className="container relative z-10 px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              About{" "}
              <span className="bg-gradient-to-r from-purple-400 to-purple-600 text-transparent bg-clip-text">
                EduLearn
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">Your Gateway to Smarter Learning!</p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
        className="container px-4 mx-auto"
      >
        {/* Introduction */}
        <motion.div variants={fadeInUp} className="max-w-4xl mx-auto mb-16">
          <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-xl border border-purple-500/30">
            <p className="text-lg text-gray-300 mb-6">
              EduLearn is an innovative online learning platform designed to help students, professionals, and lifelong
              learners gain practical skills and knowledge from anywhere, at any time. Whether you're looking to upgrade
              your career, explore a new interest, or strengthen your academic foundation, EduLearn offers a wide range
              of courses tailored to your needs.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
                <p className="text-gray-300">
                  To provide accessible, high-quality, and affordable online education that empowers individuals to
                  achieve their goals and thrive in a knowledge-driven world.
                </p>
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
                <p className="text-gray-300">
                  To become a trusted global platform that transforms learning into a flexible, enjoyable, and rewarding
                  experience for everyone.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Why Choose EduLearn */}
        <motion.div variants={fadeInUp} className="mb-16">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose EduLearn?</h2>
            <p className="text-lg text-gray-300">
              We're committed to providing the best learning experience for our students through these key features:
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300">
              <div className="bg-purple-600/20 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-7 w-7 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-center">Expert-Led Courses</h3>
              <p className="text-gray-400 text-center">
                Learn from experienced instructors and industry professionals.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300">
              <div className="bg-purple-600/20 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Clock className="h-7 w-7 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-center">Learn at Your Own Pace</h3>
              <p className="text-gray-400 text-center">Flexible schedules that fit your busy lifestyle.</p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300">
              <div className="bg-purple-600/20 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Smartphone className="h-7 w-7 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-center">Accessible Anywhere</h3>
              <p className="text-gray-400 text-center">Seamless learning on mobile, tablet, and desktop.</p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300">
              <div className="bg-purple-600/20 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Award className="h-7 w-7 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-center">Certificates of Completion</h3>
              <p className="text-gray-400 text-center">Showcase your achievements and boost your resume.</p>
            </div>
          </div>
        </motion.div>

        {/* Interactive Content Section */}
        <motion.div variants={fadeInUp} className="mb-16">
          <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-xl border border-purple-500/30">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl font-bold mb-4">Interactive Content</h2>
                <p className="text-gray-300 mb-4">
                  Learning should be engaging and effective. That's why our courses feature:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="text-purple-400 mr-2">•</div>
                    <span className="text-gray-300">High-quality video lessons with clear explanations</span>
                  </li>
                  <li className="flex items-start">
                    <div className="text-purple-400 mr-2">•</div>
                    <span className="text-gray-300">Interactive quizzes to test your understanding</span>
                  </li>
                  <li className="flex items-start">
                    <div className="text-purple-400 mr-2">•</div>
                    <span className="text-gray-300">Hands-on assignments and projects</span>
                  </li>
                  <li className="flex items-start">
                    <div className="text-purple-400 mr-2">•</div>
                    <span className="text-gray-300">Discussion forums to connect with peers and instructors</span>
                  </li>
                </ul>
              </div>
              <div className="relative">
                <div className="absolute -top-4 -right-4 w-full h-full bg-gradient-to-bl from-purple-600/20 to-transparent rounded-xl"></div>
                <img
                  src="/media/web-development.jpeg"
                  alt="Interactive learning"
                  className="w-full h-auto rounded-xl relative z-10 border border-purple-500/30"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Join Us CTA */}
        <motion.div variants={fadeInUp} className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Join Thousands of Learners</h2>
          <p className="text-lg text-gray-300 mb-8">
            Join thousands of learners who are shaping their future with EduLearn. Start your learning journey today!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/courses">
              <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 text-lg">
                Explore Courses
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/register">
              <Button
                variant="outline"
                className="border-purple-500 text-purple-400 hover:bg-purple-500/20 px-8 py-6 text-lg"
              >
                Sign Up Now
              </Button>
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
