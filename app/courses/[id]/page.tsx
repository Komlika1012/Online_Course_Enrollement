"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Clock, BarChart, Users, Award, CheckCircle, Play, BookOpen, Star, ChevronDown, ChevronUp } from "lucide-react"

// Sample course data
const coursesData = [
  {
    id: 1,
    title: "Web Development Masterclass",
    description:
      "Learn HTML, CSS, JavaScript, React, Node.js and more to become a full-stack web developer. This comprehensive course will take you from beginner to professional with hands-on projects and real-world applications.",
    price: "₹4,999",
    originalPrice: "₹9,999",
    image: "/media/web-development.jpeg",
    category: "Development",
    level: "Beginner to Advanced",
    duration: "48 hours",
    rating: 4.8,
    students: 12500,
    instructor: {
      name: "Vikram Mehta",
      bio: "Senior Web Developer with 10+ years of experience. Previously worked at Google and Microsoft.",
      image: "/media/user-profile.png",
    },
    lastUpdated: "March 2025",
    language: "Hindi & English",
    whatYouWillLearn: [
      "Build responsive websites using HTML5, CSS3, and JavaScript",
      "Create full-stack web applications with React and Node.js",
      "Implement authentication and authorization in web apps",
      "Deploy applications to production environments",
      "Work with databases like MongoDB and MySQL",
      "Optimize web applications for performance",
    ],
    curriculum: [
      {
        title: "Introduction to Web Development",
        lessons: [
          { title: "Course Overview", duration: "10 min" },
          { title: "Setting Up Your Development Environment", duration: "25 min" },
          { title: "Understanding the Web", duration: "20 min" },
        ],
      },
      {
        title: "HTML Fundamentals",
        lessons: [
          { title: "HTML Document Structure", duration: "30 min" },
          { title: "Working with Text and Links", duration: "45 min" },
          { title: "Forms and Input Elements", duration: "50 min" },
          { title: "Semantic HTML", duration: "40 min" },
        ],
      },
      {
        title: "CSS Styling",
        lessons: [
          { title: "CSS Selectors and Properties", duration: "55 min" },
          { title: "Box Model and Layout", duration: "60 min" },
          { title: "Flexbox and Grid", duration: "70 min" },
          { title: "Responsive Design", duration: "65 min" },
        ],
      },
      {
        title: "JavaScript Essentials",
        lessons: [
          { title: "JavaScript Syntax and Variables", duration: "45 min" },
          { title: "Functions and Objects", duration: "60 min" },
          { title: "DOM Manipulation", duration: "55 min" },
          { title: "Event Handling", duration: "50 min" },
          { title: "Asynchronous JavaScript", duration: "70 min" },
        ],
      },
      {
        title: "React Framework",
        lessons: [
          { title: "React Fundamentals", duration: "60 min" },
          { title: "Components and Props", duration: "55 min" },
          { title: "State and Lifecycle", duration: "65 min" },
          { title: "Hooks", duration: "70 min" },
          { title: "Routing in React", duration: "50 min" },
          { title: "State Management", duration: "75 min" },
        ],
      },
    ],
    reviews: [
      {
        name: "Ankit Sharma",
        rating: 5,
        date: "April 15, 2025",
        comment:
          "This course completely transformed my career. I went from knowing nothing about web development to landing a job as a junior developer within 3 months of completing the course.",
        image: "/media/user-profile.png",
      },
      {
        name: "Priya Patel",
        rating: 4,
        date: "March 28, 2025",
        comment:
          "Very comprehensive course with excellent explanations. The only reason I'm giving 4 stars instead of 5 is that some sections could use more practical exercises.",
        image: "/media/user-profile.png",
      },
      {
        name: "Rahul Verma",
        rating: 5,
        date: "February 10, 2025",
        comment:
          "Vikram is an excellent instructor who explains complex concepts in a simple way. The projects in this course are practical and helped me build a strong portfolio.",
        image: "/media/user-profile.png",
      },
    ],
  },
]

export default function CourseDetailsPage() {
  const params = useParams()
  const courseId = Number(params.id)
  const course = coursesData.find((c) => c.id === courseId) || coursesData[0]

  const [expandedSections, setExpandedSections] = useState<number[]>([0])

  const toggleSection = (index: number) => {
    if (expandedSections.includes(index)) {
      setExpandedSections(expandedSections.filter((i) => i !== index))
    } else {
      setExpandedSections([...expandedSections, index])
    }
  }

  return (
    <div className="pt-24 pb-16">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-black to-purple-900/30 border-y border-purple-900/30">
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="flex-1">
              <div className="mb-4">
                <span className="bg-purple-600 text-white text-xs px-2 py-1 rounded-full">{course.category}</span>
                <span className="ml-2 bg-black/70 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
                  {course.level}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-gray-300 mb-6">{course.description}</p>

              <div className="flex flex-wrap gap-6 mb-6">
                <div className="flex items-center">
                  <div className="text-yellow-400 mr-1">★</div>
                  <span className="text-white font-medium">{course.rating}</span>
                  <span className="text-gray-400 ml-1">({course.students.toLocaleString()} students)</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 text-purple-400 mr-2" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center">
                  <BarChart className="h-4 w-4 text-purple-400 mr-2" />
                  <span>{course.level}</span>
                </div>
                <div className="flex items-center">
                  <BookOpen className="h-4 w-4 text-purple-400 mr-2" />
                  <span>{course.language}</span>
                </div>
              </div>

              <div className="flex items-center mb-8">
                <img
                  src={course.instructor.image || "/placeholder.svg"}
                  alt={course.instructor.name}
                  className="w-12 h-12 rounded-full mr-4 border-2 border-purple-500"
                />
                <div>
                  <p className="font-medium">
                    Created by <span className="text-purple-400">{course.instructor.name}</span>
                  </p>
                  <p className="text-gray-400 text-sm">Last updated: {course.lastUpdated}</p>
                </div>
              </div>
            </div>

            <div className="lg:w-1/3">
              <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl overflow-hidden border border-purple-500/30 sticky top-24">
                <img src={course.image || "/placeholder.svg"} alt={course.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-2xl font-bold text-purple-400">{course.price}</div>
                    <div className="text-gray-500 text-lg line-through">{course.originalPrice}</div>
                  </div>
                  <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white mb-4 py-6 text-lg">
                    Enroll Now
                  </Button>
                  <p className="text-center text-sm text-gray-400 mb-6">30-Day Money-Back Guarantee</p>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <Clock className="h-5 w-5 text-purple-400 mr-3" />
                      <span>{course.duration} of content</span>
                    </div>
                    <div className="flex items-center">
                      <BookOpen className="h-5 w-5 text-purple-400 mr-3" />
                      <span>{course.curriculum.reduce((acc, section) => acc + section.lessons.length, 0)} lessons</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="h-5 w-5 text-purple-400 mr-3" />
                      <span>{course.students.toLocaleString()} students enrolled</span>
                    </div>
                    <div className="flex items-center">
                      <Award className="h-5 w-5 text-purple-400 mr-3" />
                      <span>Certificate of completion</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-2/3">
            <Tabs defaultValue="curriculum">
              <TabsList className="bg-black/50 border border-purple-500/30 mb-8">
                <TabsTrigger value="curriculum" className="data-[state=active]:bg-purple-600">
                  Curriculum
                </TabsTrigger>
                <TabsTrigger value="overview" className="data-[state=active]:bg-purple-600">
                  Overview
                </TabsTrigger>
                <TabsTrigger value="instructor" className="data-[state=active]:bg-purple-600">
                  Instructor
                </TabsTrigger>
                <TabsTrigger value="reviews" className="data-[state=active]:bg-purple-600">
                  Reviews
                </TabsTrigger>
              </TabsList>

              <TabsContent value="curriculum">
                <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl border border-purple-500/30 p-6 mb-8">
                  <h2 className="text-xl font-bold mb-2">Course Content</h2>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-300 mb-6">
                    <div>{course.curriculum.length} sections</div>
                    <div>•</div>
                    <div>{course.curriculum.reduce((acc, section) => acc + section.lessons.length, 0)} lectures</div>
                    <div>•</div>
                    <div>{course.duration} total length</div>
                  </div>

                  <div className="space-y-4">
                    {course.curriculum.map((section, index) => (
                      <div key={index} className="border border-purple-900/30 rounded-lg overflow-hidden">
                        <button
                          className="flex items-center justify-between w-full p-4 bg-black/50 hover:bg-purple-900/20 transition-colors"
                          onClick={() => toggleSection(index)}
                        >
                          <div className="flex items-center">
                            <span className="font-medium">{section.title}</span>
                            <span className="ml-2 text-sm text-gray-400">({section.lessons.length} lectures)</span>
                          </div>
                          {expandedSections.includes(index) ? (
                            <ChevronUp className="h-5 w-5 text-purple-400" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-purple-400" />
                          )}
                        </button>

                        {expandedSections.includes(index) && (
                          <div className="bg-black/30 border-t border-purple-900/30">
                            {section.lessons.map((lesson, lessonIndex) => (
                              <div
                                key={lessonIndex}
                                className="flex items-center justify-between p-4 border-b border-purple-900/20 last:border-0"
                              >
                                <div className="flex items-center">
                                  <Play className="h-4 w-4 text-purple-400 mr-3" />
                                  <span>{lesson.title}</span>
                                </div>
                                <span className="text-sm text-gray-400">{lesson.duration}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="overview">
                <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl border border-purple-500/30 p-6 mb-8">
                  <h2 className="text-xl font-bold mb-6">What You'll Learn</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    {course.whatYouWillLearn.map((item, index) => (
                      <div key={index} className="flex">
                        <CheckCircle className="h-5 w-5 text-purple-400 mr-3 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <h2 className="text-xl font-bold mb-4">Description</h2>
                  <div className="space-y-4 text-gray-300">
                    <p>
                      This comprehensive Web Development course is designed to take you from beginner to professional,
                      covering all the essential technologies and frameworks used in modern web development.
                    </p>
                    <p>
                      Whether you're looking to start a career as a web developer, create your own websites, or improve
                      your development skills, this course provides everything you need to succeed.
                    </p>
                    <p>
                      Through hands-on projects and real-world examples, you'll gain practical experience that will
                      prepare you for professional web development work. By the end of the course, you'll have built
                      several complete web applications that you can add to your portfolio.
                    </p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="instructor">
                <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl border border-purple-500/30 p-6 mb-8">
                  <div className="flex items-center mb-6">
                    <img
                      src={course.instructor.image || "/placeholder.svg"}
                      alt={course.instructor.name}
                      className="w-20 h-20 rounded-full mr-6 border-2 border-purple-500"
                    />
                    <div>
                      <h2 className="text-xl font-bold mb-1">{course.instructor.name}</h2>
                      <p className="text-gray-400">Senior Web Developer</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-6 mb-6 text-sm">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 mr-2" />
                      <span>4.8 Instructor Rating</span>
                    </div>
                    <div className="flex items-center">
                      <Award className="h-4 w-4 text-purple-400 mr-2" />
                      <span>15 Courses</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 text-purple-400 mr-2" />
                      <span>50,000+ Students</span>
                    </div>
                  </div>

                  <div className="space-y-4 text-gray-300">
                    <p>{course.instructor.bio}</p>
                    <p>
                      With a passion for teaching, Vikram has helped thousands of students learn web development and
                      launch their careers in the tech industry. His teaching approach focuses on practical, hands-on
                      learning with real-world projects.
                    </p>
                    <p>
                      Vikram regularly updates his courses to keep up with the latest technologies and industry trends,
                      ensuring that his students always learn relevant and in-demand skills.
                    </p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="reviews">
                <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl border border-purple-500/30 p-6 mb-8">
                  <div className="flex flex-col md:flex-row items-start gap-8 mb-8">
                    <div className="md:w-1/3 text-center">
                      <div className="text-5xl font-bold text-purple-400 mb-2">{course.rating}</div>
                      <div className="flex justify-center mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-5 w-5 ${i < Math.floor(course.rating) ? "text-yellow-400" : "text-gray-600"}`}
                          />
                        ))}
                      </div>
                      <p className="text-gray-400">Course Rating</p>
                    </div>

                    <div className="flex-1">
                      <h3 className="font-medium mb-4">Rating Breakdown</h3>
                      {[5, 4, 3, 2, 1].map((star) => (
                        <div key={star} className="flex items-center mb-2">
                          <div className="w-20 flex items-center">
                            <span className="mr-2">{star}</span>
                            <Star className="h-4 w-4 text-yellow-400" />
                          </div>
                          <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-yellow-400 rounded-full"
                              style={{
                                width: `${star === 5 ? 75 : star === 4 ? 20 : star === 3 ? 5 : 0}%`,
                              }}
                            ></div>
                          </div>
                          <span className="w-12 text-right text-sm text-gray-400">
                            {star === 5 ? "75%" : star === 4 ? "20%" : star === 3 ? "5%" : "0%"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <h3 className="font-medium mb-6">Student Reviews</h3>
                  <div className="space-y-6">
                    {course.reviews.map((review, index) => (
                      <div key={index} className="border-b border-purple-900/30 pb-6 last:border-0">
                        <div className="flex items-start">
                          <img
                            src={review.image || "/placeholder.svg"}
                            alt={review.name}
                            className="w-12 h-12 rounded-full mr-4 border border-purple-500"
                          />
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                              <h4 className="font-medium">{review.name}</h4>
                              <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-4 w-4 ${i < review.rating ? "text-yellow-400" : "text-gray-600"}`}
                                  />
                                ))}
                              </div>
                              <span className="text-sm text-gray-400">{review.date}</span>
                            </div>
                            <p className="text-gray-300">{review.comment}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <div className="lg:w-1/3">
            {/* This is intentionally left empty for desktop as the course card is sticky in the hero section */}
            <div className="lg:hidden">
              <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl overflow-hidden border border-purple-500/30 mb-8">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-2xl font-bold text-purple-400">{course.price}</div>
                    <div className="text-gray-500 text-lg line-through">{course.originalPrice}</div>
                  </div>
                  <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white mb-4 py-6 text-lg">
                    Enroll Now
                  </Button>
                  <p className="text-center text-sm text-gray-400 mb-6">30-Day Money-Back Guarantee</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
