import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-black/80 backdrop-blur-md border-t border-purple-900/50 pt-16 pb-8 relative z-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-purple-600 text-transparent bg-clip-text">
                EduLearn
              </h3>
            </Link>
            <p className="text-gray-400 mb-6 max-w-md">
              Empowering careers through quality education and skill development. Join our community of learners and
              transform your future.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-purple-900/30 hover:bg-purple-800/50 text-purple-400 p-2 rounded-full transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-purple-900/30 hover:bg-purple-800/50 text-purple-400 p-2 rounded-full transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-purple-900/30 hover:bg-purple-800/50 text-purple-400 p-2 rounded-full transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-purple-900/30 hover:bg-purple-800/50 text-purple-400 p-2 rounded-full transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-purple-900/30 hover:bg-purple-800/50 text-purple-400 p-2 rounded-full transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-gray-400 hover:text-purple-400 transition-colors inline-block">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/courses" className="text-gray-400 hover:text-purple-400 transition-colors inline-block">
                  Courses
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-purple-400 transition-colors inline-block">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-purple-400 transition-colors inline-block">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-gray-400 hover:text-purple-400 transition-colors inline-block">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/register" className="text-gray-400 hover:text-purple-400 transition-colors inline-block">
                  Register
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Course Categories</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/courses?category=development"
                  className="text-gray-400 hover:text-purple-400 transition-colors inline-block"
                >
                  Development
                </Link>
              </li>
              <li>
                <Link
                  href="/courses?category=data-science"
                  className="text-gray-400 hover:text-purple-400 transition-colors inline-block"
                >
                  Data Science
                </Link>
              </li>
              <li>
                <Link
                  href="/courses?category=marketing"
                  className="text-gray-400 hover:text-purple-400 transition-colors inline-block"
                >
                  Marketing
                </Link>
              </li>
              <li>
                <Link
                  href="/courses?category=design"
                  className="text-gray-400 hover:text-purple-400 transition-colors inline-block"
                >
                  Design
                </Link>
              </li>
              <li>
                <Link
                  href="/courses?category=business"
                  className="text-gray-400 hover:text-purple-400 transition-colors inline-block"
                >
                  Business
                </Link>
              </li>
              <li>
                <Link href="/courses" className="text-gray-400 hover:text-purple-400 transition-colors inline-block">
                  View All
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-purple-400 mr-3 mt-0.5 shrink-0" />
                <span className="text-gray-400">
                  123 Education Street
                  <br />
                  Pune, Maharashtra 411001
                  <br />
                  India
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-purple-400 mr-3 shrink-0" />
                <span className="text-gray-400">+91 98765 43210</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-purple-400 mr-3 shrink-0" />
                <span className="text-gray-400">info@edulearn.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-purple-900/30 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} EduLearn. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link href="/terms" className="text-gray-500 hover:text-purple-400 text-sm transition-colors">
                Terms of Service
              </Link>
              <Link href="/privacy" className="text-gray-500 hover:text-purple-400 text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="/faq" className="text-gray-500 hover:text-purple-400 text-sm transition-colors">
                FAQ
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
