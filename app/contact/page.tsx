"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  CheckCircle2,
} from "lucide-react"
import { motion } from "framer-motion"

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }))

    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!formState.name.trim()) {
      newErrors.name = "Name is required"
    }
    if (!formState.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/^\S+@\S+\.\S+$/.test(formState.email)) {
      newErrors.email = "Email is invalid"
    }
    if (!formState.subject.trim()) {
      newErrors.subject = "Subject is required"
    }
    if (!formState.message.trim()) {
      newErrors.message = "Message is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      console.log("Form submitted:", formState)
      // Here you would typically send the form data to your backend
      setIsSubmitted(true)
      // Reset form
      setFormState({
        name: "",
        email: "",
        subject: "",
        message: "",
      })
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <div className="pt-32 pb-16">
      <div className="container px-4 mx-auto">
        <motion.div initial="hidden" animate="visible" variants={containerVariants} className="max-w-5xl mx-auto">
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Get in{" "}
              <span className="bg-gradient-to-r from-purple-400 to-purple-600 text-transparent bg-clip-text">
                Touch
              </span>
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Have questions about our courses or need help? We're here for you. Reach out to our team and we'll get
              back to you as soon as possible.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 text-center"
            >
              <div className="bg-purple-600/20 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-7 w-7 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Our Location</h3>
              <p className="text-gray-300">
                123 Education Street
                <br />
                Pune, Maharashtra 411001
                <br />
                India
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 text-center"
            >
              <div className="bg-purple-600/20 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Phone className="h-7 w-7 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Contact Info</h3>
              <p className="text-gray-300">
                Phone: +91 98765 43210
                <br />
                Toll Free: 1800 123 4567
                <br />
                <span className="flex items-center justify-center mt-1">
                  <Mail className="h-4 w-4 mr-1" />
                  info@edulearn.com
                </span>
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 text-center"
            >
              <div className="bg-purple-600/20 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Clock className="h-7 w-7 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Office Hours</h3>
              <p className="text-gray-300">
                Monday - Friday: 9 AM - 6 PM
                <br />
                Saturday: 10 AM - 4 PM
                <br />
                Sunday: Closed
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-5 gap-8 mb-16">
            <motion.div
              variants={itemVariants}
              className="md:col-span-2 bg-gradient-to-br from-gray-900 to-black rounded-xl p-6 border border-purple-500/20"
            >
              <h3 className="text-2xl font-semibold mb-6">Contact Us</h3>

              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <div className="bg-purple-600/20 p-4 rounded-full w-20 h-20 flex items-center justify-center mb-4">
                    <CheckCircle2 className="h-10 w-10 text-purple-400" />
                  </div>
                  <h4 className="text-xl font-semibold mb-2">Message Sent!</h4>
                  <p className="text-gray-300 mb-6">Thank you for reaching out. We'll get back to you shortly.</p>
                  <Button
                    onClick={() => setIsSubmitted(false)}
                    className="bg-purple-600 hover:bg-purple-700 text-white"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Your Name</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      className={`mt-1 bg-black/50 border-purple-500/30 focus-visible:ring-purple-500 ${
                        errors.name ? "border-red-500" : ""
                      }`}
                      placeholder="Enter your name"
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formState.email}
                      onChange={handleChange}
                      className={`mt-1 bg-black/50 border-purple-500/30 focus-visible:ring-purple-500 ${
                        errors.email ? "border-red-500" : ""
                      }`}
                      placeholder="Enter your email"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formState.subject}
                      onChange={handleChange}
                      className={`mt-1 bg-black/50 border-purple-500/30 focus-visible:ring-purple-500 ${
                        errors.subject ? "border-red-500" : ""
                      }`}
                      placeholder="Enter subject"
                    />
                    {errors.subject && <p className="text-red-500 text-sm mt-1">{errors.subject}</p>}
                  </div>

                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      className={`mt-1 bg-black/50 border-purple-500/30 focus-visible:ring-purple-500 min-h-[120px] ${
                        errors.message ? "border-red-500" : ""
                      }`}
                      placeholder="Your message"
                    />
                    {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                  </div>

                  <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                    <Send className="mr-2 h-4 w-4" /> Send Message
                  </Button>
                </form>
              )}

              <div className="mt-8">
                <p className="text-gray-400 mb-4">Connect with us on social media:</p>
                <div className="flex justify-center space-x-4">
                  <a
                    href="#"
                    className="bg-purple-900/30 hover:bg-purple-800/50 text-purple-400 p-2 rounded-full transition-colors"
                  >
                    <Facebook className="h-5 w-5" />
                  </a>
                  <a
                    href="#"
                    className="bg-purple-900/30 hover:bg-purple-800/50 text-purple-400 p-2 rounded-full transition-colors"
                  >
                    <Twitter className="h-5 w-5" />
                  </a>
                  <a
                    href="#"
                    className="bg-purple-900/30 hover:bg-purple-800/50 text-purple-400 p-2 rounded-full transition-colors"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a
                    href="#"
                    className="bg-purple-900/30 hover:bg-purple-800/50 text-purple-400 p-2 rounded-full transition-colors"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a
                    href="#"
                    className="bg-purple-900/30 hover:bg-purple-800/50 text-purple-400 p-2 rounded-full transition-colors"
                  >
                    <Youtube className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="md:col-span-3 bg-gradient-to-br from-gray-900 to-black rounded-xl overflow-hidden border border-purple-500/20 h-[500px] md:h-auto"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d242118.14199614953!2d73.72287834316403!3d18.524564859944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf2e67461101%3A0x828d43bf9d9ee343!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1715111111111!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-80 hover:opacity-100 hover:grayscale-0 transition-all duration-500"
              ></iframe>
            </motion.div>
          </div>

          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-r from-purple-900/30 to-black p-8 md:p-12 rounded-2xl border border-purple-500/30 text-center"
          >
            <h2 className="text-3xl font-bold mb-4">Need Immediate Assistance?</h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">
              Our support team is available to help you with any questions about our courses, enrollment process, or
              technical issues.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 text-lg">
                <Phone className="mr-2 h-5 w-5" /> Call Us Now
              </Button>
              <Button
                variant="outline"
                className="border-purple-500 text-purple-400 hover:bg-purple-500/20 px-8 py-6 text-lg"
              >
                <Mail className="mr-2 h-5 w-5" /> Email Support
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
