"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter, Clock, BarChart } from "lucide-react"

// Sample course data
const coursesData = [
  {
    id: 1,
    title: "Web Development Masterclass",
    description: "Learn HTML, CSS, JavaScript, React, Node.js and more to become a full-stack web developer.",
    price: "₹4,999",
    originalPrice: "₹9,999",
    image: "/media/web-development.jpeg",
    category: "Development",
    level: "Beginner to Advanced",
    duration: "48 hours",
    rating: 4.8,
    students: 12500,
    instructor: "Vikram Mehta",
  },
  {
    id: 2,
    title: "Data Science Fundamentals",
    description: "Master data analysis, visualization, machine learning and statistical methods.",
    price: "₹6,499",
    originalPrice: "₹12,999",
    image: "/media/data-science.jpeg",
    category: "Data Science",
    level: "Intermediate",
    duration: "56 hours",
    rating: 4.7,
    students: 8900,
    instructor: "Neha Gupta",
  },
  {
    id: 3,
    title: "Digital Marketing Pro",
    description: "Learn SEO, social media marketing, content strategy, and paid advertising campaigns.",
    price: "₹3,999",
    originalPrice: "₹7,999",
    image: "/media/digital-marketing.jpeg",
    category: "Marketing",
    level: "All Levels",
    duration: "36 hours",
    rating: 4.9,
    students: 15200,
    instructor: "Arjun Kapoor",
  },
  {
    id: 4,
    title: "UI/UX Design Essentials",
    description: "Master user interface and experience design principles using Figma and Adobe XD.",
    price: "₹5,499",
    originalPrice: "₹10,999",
    image: "/media/ui-ux-design.jpeg",
    category: "Design",
    level: "Beginner",
    duration: "42 hours",
    rating: 4.6,
    students: 7800,
    instructor: "Priya Sharma",
  },
  {
    id: 5,
    title: "Python Programming Bootcamp",
    description:
      "Comprehensive Python course covering basics to advanced concepts including data structures and algorithms.",
    price: "₹4,499",
    originalPrice: "₹8,999",
    image: "/media/python-bootcamp.jpeg",
    category: "Development",
    level: "Beginner to Intermediate",
    duration: "38 hours",
    rating: 4.8,
    students: 14300,
    instructor: "Rahul Verma",
  },
  {
    id: 6,
    title: "Mobile App Development with Flutter",
    description: "Build cross-platform mobile apps for iOS and Android using Flutter and Dart.",
    price: "₹5,999",
    originalPrice: "₹11,999",
    image: "/media/flutter-app-development.jpeg",
    category: "Development",
    level: "Intermediate",
    duration: "52 hours",
    rating: 4.7,
    students: 6500,
    instructor: "Ananya Patel",
  },
]

// Categories
const categories = ["All Categories", "Development", "Data Science", "Marketing", "Design", "Business"]

// Levels
const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"]

export default function CoursesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All Categories")
  const [selectedLevel, setSelectedLevel] = useState("All Levels")
  const [showFilters, setShowFilters] = useState(false)

  // Filter courses based on search term, category, and level
  const filteredCourses = coursesData.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategory = selectedCategory === "All Categories" || course.category === selectedCategory

    const matchesLevel = selectedLevel === "All Levels" || course.level.includes(selectedLevel)

    return matchesSearch && matchesCategory && matchesLevel
  })

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Explore Our{" "}
            <span className="bg-gradient-to-r from-purple-400 to-purple-600 text-transparent bg-clip-text">
              Courses
            </span>
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl">
            Browse our comprehensive collection of courses designed to help you master new skills and advance your
            career.
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-gradient-to-r from-gray-900 to-black p-6 rounded-xl border border-purple-500/30 mb-12">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search for courses..."
                className="pl-10 bg-black/50 border-purple-500/30 focus-visible:ring-purple-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button
              variant="outline"
              className="border-purple-500 text-purple-400 hover:bg-purple-500/20"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter className="mr-2 h-4 w-4" />
              Filters
            </Button>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-purple-900/30">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      size="sm"
                      className={
                        selectedCategory === category
                          ? "bg-purple-600 hover:bg-purple-700 text-white"
                          : "border-purple-500/30 text-gray-300 hover:bg-purple-500/20"
                      }
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Level</label>
                <div className="flex flex-wrap gap-2">
                  {levels.map((level) => (
                    <Button
                      key={level}
                      variant={selectedLevel === level ? "default" : "outline"}
                      size="sm"
                      className={
                        selectedLevel === level
                          ? "bg-purple-600 hover:bg-purple-700 text-white"
                          : "border-purple-500/30 text-gray-300 hover:bg-purple-500/20"
                      }
                      onClick={() => setSelectedLevel(level)}
                    >
                      {level}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Courses Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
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
                  <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
                    {course.level}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-purple-400 transition-colors line-clamp-2">
                    {course.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">{course.description}</p>
                  <div className="flex items-center mb-4 text-sm">
                    <div className="flex items-center mr-4">
                      <Clock className="h-4 w-4 text-purple-400 mr-1" />
                      <span className="text-gray-300">{course.duration}</span>
                    </div>
                    <div className="flex items-center">
                      <BarChart className="h-4 w-4 text-purple-400 mr-1" />
                      <span className="text-gray-300">{course.level}</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center">
                      <div className="text-yellow-400 mr-1">★</div>
                      <span className="text-gray-300">{course.rating}</span>
                      <span className="text-gray-500 text-sm ml-2">({course.students.toLocaleString()})</span>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-purple-400">{course.price}</div>
                      <div className="text-sm text-gray-500 line-through">{course.originalPrice}</div>
                    </div>
                  </div>
                  <Link href={`/courses/${course.id}`}>
                    <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">View Details</Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="bg-purple-600/20 p-3 rounded-full w-fit mx-auto mb-4">
              <Search className="h-6 w-6 text-purple-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No courses found</h3>
            <p className="text-gray-400 mb-6">We couldn't find any courses matching your search criteria.</p>
            <Button
              variant="outline"
              className="border-purple-500 text-purple-400 hover:bg-purple-500/20"
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("All Categories")
                setSelectedLevel("All Levels")
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
