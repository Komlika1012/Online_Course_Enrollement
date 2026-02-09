import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, BookOpen, Award, Users } from "lucide-react"

export default function Home() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Unlock Your Potential with{" "}
              <span className="bg-gradient-to-r from-purple-400 to-purple-600 text-transparent bg-clip-text">
                Premium Courses
              </span>
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl">
              Discover top-quality courses taught by industry experts. Enhance your skills and advance your career with
              our comprehensive learning platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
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
                  Sign Up
                </Button>
              </Link>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="relative z-10 rounded-xl overflow-hidden shadow-2xl shadow-purple-500/20 border border-purple-500/30">
              <img src="/media/study-workspace.jpeg" alt="Online learning" className="w-full h-auto" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-full h-full bg-gradient-to-br from-purple-600/20 to-purple-900/20 rounded-xl -z-10"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-black/50 backdrop-blur-sm py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-purple-400 to-purple-600 text-transparent bg-clip-text">
              EduLearn
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10">
              <div className="bg-purple-600/20 p-3 rounded-full w-fit mb-4">
                <BookOpen className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Comprehensive Curriculum</h3>
              <p className="text-gray-400">
                Our courses cover everything from basics to advanced topics, ensuring you gain complete mastery of the
                subject.
              </p>
            </div>
            <div className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10">
              <div className="bg-purple-600/20 p-3 rounded-full w-fit mb-4">
                <Users className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Instructors</h3>
              <p className="text-gray-400">
                Learn from industry professionals with years of experience and proven expertise in their fields.
              </p>
            </div>
            <div className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10">
              <div className="bg-purple-600/20 p-3 rounded-full w-fit mb-4">
                <Award className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Recognized Certification</h3>
              <p className="text-gray-400">
                Earn certificates that are recognized by top employers and add credibility to your professional profile.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              About{" "}
              <span className="bg-gradient-to-r from-purple-400 to-purple-600 text-transparent bg-clip-text">
                EduLearn
              </span>
            </h2>
            <p className="text-lg text-gray-300">
              Founded in 2018, EduLearn is India's premier online learning platform, offering high-quality courses
              designed to help learners gain practical skills from industry experts.
            </p>
            <p className="text-lg text-gray-300">
              Our mission is to bridge the education gap in India by providing affordable, high-quality courses taught
              by industry experts, accessible from anywhere with an internet connection.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-gradient-to-br from-gray-900 to-black p-4 rounded-xl border border-purple-500/20">
                <div className="text-2xl font-bold text-purple-400 mb-1">100,000+</div>
                <div className="text-sm text-gray-400">Active Students</div>
              </div>
              <div className="bg-gradient-to-br from-gray-900 to-black p-4 rounded-xl border border-purple-500/20">
                <div className="text-2xl font-bold text-purple-400 mb-1">500+</div>
                <div className="text-sm text-gray-400">Expert-Led Courses</div>
              </div>
              <div className="bg-gradient-to-br from-gray-900 to-black p-4 rounded-xl border border-purple-500/20">
                <div className="text-2xl font-bold text-purple-400 mb-1">50+</div>
                <div className="text-sm text-gray-400">Industry Partners</div>
              </div>
              <div className="bg-gradient-to-br from-gray-900 to-black p-4 rounded-xl border border-purple-500/20">
                <div className="text-2xl font-bold text-purple-400 mb-1">95%</div>
                <div className="text-sm text-gray-400">Satisfaction Rate</div>
              </div>
            </div>

            <div className="pt-2">
              <Link href="/about">
                <Button variant="outline" className="border-purple-500 text-purple-400 hover:bg-purple-500/20">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-6 -right-6 w-full h-full bg-gradient-to-br from-purple-600/20 to-purple-900/20 rounded-xl -z-10"></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="/media/web-development.jpeg"
                  alt="Web Development Course"
                  className="rounded-lg border border-purple-500/30 shadow-lg shadow-purple-500/20 h-48 object-cover w-full"
                />
                <img
                  src="/media/data-science.jpeg"
                  alt="Data Science Course"
                  className="rounded-lg border border-purple-500/30 shadow-lg shadow-purple-500/20 h-32 object-cover w-full"
                />
              </div>
              <div className="space-y-4 pt-6">
                <img
                  src="/media/digital-marketing.jpeg"
                  alt="Digital Marketing Course"
                  className="rounded-lg border border-purple-500/30 shadow-lg shadow-purple-500/20 h-32 object-cover w-full"
                />
                <img
                  src="/media/ui-ux-design.jpeg"
                  alt="UI/UX Design Course"
                  className="rounded-lg border border-purple-500/30 shadow-lg shadow-purple-500/20 h-48 object-cover w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Courses Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">
            Popular{" "}
            <span className="bg-gradient-to-r from-purple-400 to-purple-600 text-transparent bg-clip-text">
              Courses
            </span>
          </h2>
          <Link href="/courses">
            <Button variant="link" className="text-purple-400 hover:text-purple-300">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Web Development Masterclass",
              price: "₹4,999",
              image: "/media/web-development.jpeg",
              category: "Development",
              rating: 4.8,
              students: 12500,
            },
            {
              title: "Data Science Fundamentals",
              price: "₹6,499",
              image: "/media/data-science.jpeg",
              category: "Data Science",
              rating: 4.7,
              students: 8900,
            },
            {
              title: "Digital Marketing Pro",
              price: "₹3,999",
              image: "/media/digital-marketing.jpeg",
              category: "Marketing",
              rating: 4.9,
              students: 15200,
            },
          ].map((course, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-900 to-black rounded-xl overflow-hidden border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10 group"
            >
              <div className="relative">
                <img
                  src={course.image || "/placeholder.svg"}
                  alt={course.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-purple-600 text-white text-xs px-2 py-1 rounded-full">
                  {course.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-purple-400 transition-colors">
                  {course.title}
                </h3>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center">
                    <div className="text-yellow-400 mr-1">★</div>
                    <span className="text-gray-300">{course.rating}</span>
                    <span className="text-gray-500 text-sm ml-2">({course.students.toLocaleString()} students)</span>
                  </div>
                  <div className="text-lg font-bold text-purple-400">{course.price}</div>
                </div>
                <Link href={`/courses/${index + 1}`}>
                  <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">View Details</Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-black/50 backdrop-blur-sm py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            What Our{" "}
            <span className="bg-gradient-to-r from-purple-400 to-purple-600 text-transparent bg-clip-text">
              Students Say
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Priya Sharma",
                role: "Web Developer",
                image: "/media/user-profile.png",
                text: "The web development course was comprehensive and well-structured. I was able to land a job within 2 months of completing it!",
              },
              {
                name: "Rahul Verma",
                role: "Data Analyst",
                image: "/media/user-profile.png",
                text: "The data science course helped me transition from a non-technical role to a data analyst position. The instructors were extremely helpful.",
              },
              {
                name: "Ananya Patel",
                role: "Digital Marketer",
                image: "/media/user-profile.png",
                text: "I've taken several digital marketing courses, but this one stands out for its practical approach and up-to-date content.",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl border border-purple-500/20"
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4 border-2 border-purple-500"
                  />
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-gray-400 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-300 italic">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div
          className="bg-gradient-to-r from-purple-900/30 to-black p-8 md:p-12 rounded-2xl border border-purple-500/30 text-center"
          style={{
            backgroundImage: 'url("/media/enroll-now.jpeg")',
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundBlendMode: "overlay",
            backgroundColor: "rgba(0,0,0,0.7)",
          }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Learning Journey?</h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            Join thousands of students who have transformed their careers with our courses. Get started today!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/courses">
              <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 text-lg">
                Explore Courses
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
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/80 backdrop-blur-md border-t border-purple-900/50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-purple-600 text-transparent bg-clip-text">
                EduLearn
              </h3>
              <p className="text-gray-400 mb-4">Empowering careers through quality education and skill development.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/courses" className="text-gray-400 hover:text-purple-400 transition-colors">
                    Courses
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-gray-400 hover:text-purple-400 transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-gray-400 hover:text-purple-400 transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="text-gray-400 hover:text-purple-400 transition-colors">
                    FAQs
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Categories</h4>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/courses?category=development"
                    className="text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    Development
                  </Link>
                </li>
                <li>
                  <Link
                    href="/courses?category=data-science"
                    className="text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    Data Science
                  </Link>
                </li>
                <li>
                  <Link
                    href="/courses?category=marketing"
                    className="text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    Marketing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/courses?category=design"
                    className="text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    Design
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
              <address className="not-italic text-gray-400">
                <p>123 Education Street</p>
                <p>Bangalore, Karnataka 560001</p>
                <p className="mt-2">Email: info@edulearn.com</p>
                <p>Phone: +91 9876543210</p>
              </address>
            </div>
          </div>
          <div className="border-t border-purple-900/50 mt-8 pt-8 text-center text-gray-500">
            <p>© 2025 EduLearn. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
