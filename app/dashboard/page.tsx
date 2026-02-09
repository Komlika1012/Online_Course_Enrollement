"use client"

import { Input } from "@/components/ui/input"

import { Label } from "@/components/ui/label"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, Clock, Award, Calendar, Play, CheckCircle, Bell, User, Lock } from "lucide-react"

// Sample enrolled courses data
const enrolledCourses = [
  {
    id: 1,
    title: "Web Development Masterclass",
    image: "/media/web-development.jpeg",
    progress: 65,
    instructor: "Vikram Mehta",
    lastAccessed: "2 days ago",
    nextLesson: "React Hooks",
    totalLessons: 48,
    completedLessons: 31,
  },
  {
    id: 2,
    title: "Data Science Fundamentals",
    image: "/media/data-science.jpeg",
    progress: 30,
    instructor: "Neha Gupta",
    lastAccessed: "1 week ago",
    nextLesson: "Statistical Methods",
    totalLessons: 56,
    completedLessons: 17,
  },
  {
    id: 3,
    title: "Digital Marketing Pro",
    image: "/media/digital-marketing.jpeg",
    progress: 10,
    instructor: "Arjun Kapoor",
    lastAccessed: "3 days ago",
    nextLesson: "SEO Fundamentals",
    totalLessons: 36,
    completedLessons: 4,
  },
]

// Sample notifications
const notifications = [
  {
    id: 1,
    title: "New lesson available",
    message: "A new lesson has been added to Web Development Masterclass",
    time: "2 hours ago",
    read: false,
  },
  {
    id: 2,
    title: "Assignment reminder",
    message: "Your Data Science project is due in 2 days",
    time: "1 day ago",
    read: true,
  },
  {
    id: 3,
    title: "Course completion",
    message: "Congratulations! You've completed the JavaScript Basics course",
    time: "1 week ago",
    read: true,
  },
]

// Sample certificates
const certificates = [
  {
    id: 1,
    title: "JavaScript Basics",
    issueDate: "April 15, 2025",
    image: "/media/web-development.jpeg",
  },
  {
    id: 2,
    title: "HTML & CSS Fundamentals",
    issueDate: "February 20, 2025",
    image: "/media/web-development.jpeg",
  },
]

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("courses")

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Dashboard Header */}
        <div className="mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Welcome back,{" "}
            <span className="bg-gradient-to-r from-purple-400 to-purple-600 text-transparent bg-clip-text">Rahul</span>
          </h1>
          <p className="text-gray-300">Track your progress and continue learning</p>
        </div>

        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="bg-purple-600/20 p-3 rounded-full mr-4">
                <BookOpen className="h-6 w-6 text-purple-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Enrolled Courses</h3>
                <p className="text-gray-400">Total courses you're taking</p>
              </div>
            </div>
            <p className="text-3xl font-bold">{enrolledCourses.length}</p>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="bg-purple-600/20 p-3 rounded-full mr-4">
                <Clock className="h-6 w-6 text-purple-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Learning Hours</h3>
                <p className="text-gray-400">Total time spent learning</p>
              </div>
            </div>
            <p className="text-3xl font-bold">42h</p>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="bg-purple-600/20 p-3 rounded-full mr-4">
                <Award className="h-6 w-6 text-purple-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Certificates</h3>
                <p className="text-gray-400">Certificates earned</p>
              </div>
            </div>
            <p className="text-3xl font-bold">{certificates.length}</p>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="bg-purple-600/20 p-3 rounded-full mr-4">
                <Calendar className="h-6 w-6 text-purple-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Learning Streak</h3>
                <p className="text-gray-400">Consecutive days learning</p>
              </div>
            </div>
            <p className="text-3xl font-bold">7 days</p>
          </div>
        </div>

        {/* Dashboard Tabs */}
        <Tabs defaultValue="courses" onValueChange={setActiveTab} className="mb-12">
          <TabsList className="bg-black/50 border border-purple-500/30 mb-8">
            <TabsTrigger value="courses" className="data-[state=active]:bg-purple-600">
              My Courses
            </TabsTrigger>
            <TabsTrigger value="notifications" className="data-[state=active]:bg-purple-600">
              Notifications
            </TabsTrigger>
            <TabsTrigger value="certificates" className="data-[state=active]:bg-purple-600">
              Certificates
            </TabsTrigger>
            <TabsTrigger value="profile" className="data-[state=active]:bg-purple-600">
              Profile
            </TabsTrigger>
          </TabsList>

          <TabsContent value="courses">
            <div className="space-y-6">
              {enrolledCourses.map((course) => (
                <div
                  key={course.id}
                  className="bg-gradient-to-br from-gray-900 to-black rounded-xl overflow-hidden border border-purple-500/30 hover:border-purple-500/50 transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/4">
                      <img
                        src={course.image || "/placeholder.svg"}
                        alt={course.title}
                        className="w-full h-48 md:h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 p-6">
                      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                        <h3 className="text-xl font-semibold mb-2 md:mb-0">{course.title}</h3>
                        <div className="text-sm text-gray-400">Last accessed: {course.lastAccessed}</div>
                      </div>

                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span>Progress</span>
                          <span>{course.progress}%</span>
                        </div>
                        <Progress
                          value={course.progress}
                          className="h-2 bg-gray-700"
                          indicatorClassName="bg-purple-600"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 text-sm">
                        <div className="flex items-center">
                          <BookOpen className="h-4 w-4 text-purple-400 mr-2" />
                          <span>Instructor: {course.instructor}</span>
                        </div>
                        <div className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-purple-400 mr-2" />
                          <span>
                            {course.completedLessons}/{course.totalLessons} lessons
                          </span>
                        </div>
                        <div className="flex items-center">
                          <Play className="h-4 w-4 text-purple-400 mr-2" />
                          <span>Next: {course.nextLesson}</span>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4">
                        <Link href={`/courses/${course.id}`}>
                          <Button
                            variant="outline"
                            className="border-purple-500 text-purple-400 hover:bg-purple-500/20"
                          >
                            Course Details
                          </Button>
                        </Link>
                        <Link href={`/courses/${course.id}/learn`}>
                          <Button className="bg-purple-600 hover:bg-purple-700 text-white">Continue Learning</Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="notifications">
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl overflow-hidden border border-purple-500/30 p-6">
              <h2 className="text-xl font-semibold mb-6">Your Notifications</h2>

              {notifications.length > 0 ? (
                <div className="space-y-4">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 rounded-lg border ${notification.read ? "border-purple-500/20 bg-black/30" : "border-purple-500/50 bg-purple-900/10"}`}
                    >
                      <div className="flex items-start">
                        <div
                          className={`p-2 rounded-full mr-4 ${notification.read ? "bg-gray-800" : "bg-purple-600/30"}`}
                        >
                          <Bell className={`h-5 w-5 ${notification.read ? "text-gray-400" : "text-purple-400"}`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between mb-1">
                            <h4 className="font-medium">{notification.title}</h4>
                            <span className="text-sm text-gray-400">{notification.time}</span>
                          </div>
                          <p className="text-gray-300 text-sm">{notification.message}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Bell className="h-12 w-12 text-gray-500 mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">No notifications</h3>
                  <p className="text-gray-400">You're all caught up!</p>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="certificates">
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl overflow-hidden border border-purple-500/30 p-6">
              <h2 className="text-xl font-semibold mb-6">Your Certificates</h2>

              {certificates.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {certificates.map((certificate) => (
                    <div
                      key={certificate.id}
                      className="border border-purple-500/30 rounded-lg overflow-hidden hover:border-purple-500/50 transition-all duration-300"
                    >
                      <img
                        src={certificate.image || "/placeholder.svg"}
                        alt={certificate.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="p-4">
                        <h3 className="font-semibold mb-2">{certificate.title}</h3>
                        <p className="text-gray-400 text-sm mb-4">Issued on {certificate.issueDate}</p>
                        <div className="flex gap-4">
                          <Button
                            variant="outline"
                            className="border-purple-500 text-purple-400 hover:bg-purple-500/20 flex-1"
                          >
                            View
                          </Button>
                          <Button
                            variant="outline"
                            className="border-purple-500 text-purple-400 hover:bg-purple-500/20 flex-1"
                          >
                            Download
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Award className="h-12 w-12 text-gray-500 mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">No certificates yet</h3>
                  <p className="text-gray-400 mb-4">Complete a course to earn your first certificate</p>
                  <Link href="/courses">
                    <Button className="bg-purple-600 hover:bg-purple-700 text-white">Browse Courses</Button>
                  </Link>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="profile">
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl overflow-hidden border border-purple-500/30 p-6">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-1/3">
                  <div className="text-center mb-6">
                    <div className="w-32 h-32 rounded-full border-4 border-purple-500 overflow-hidden mx-auto mb-4">
                      <img src="/media/user-profile.png" alt="Profile" className="w-full h-full object-cover" />
                    </div>
                    <h2 className="text-xl font-semibold">Rahul Verma</h2>
                    <p className="text-gray-400">rahul.verma@example.com</p>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-black/30 border border-purple-500/20">
                      <h3 className="font-medium mb-2">Learning Stats</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Joined</span>
                          <span>January 15, 2025</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Courses Completed</span>
                          <span>2</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Total Learning Hours</span>
                          <span>42 hours</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Certificates Earned</span>
                          <span>2</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 rounded-lg bg-black/30 border border-purple-500/20">
                      <h3 className="font-medium mb-2">Account Settings</h3>
                      <div className="space-y-3">
                        <Button
                          variant="outline"
                          className="w-full border-purple-500 text-purple-400 hover:bg-purple-500/20 justify-start"
                        >
                          <User className="h-4 w-4 mr-2" />
                          Edit Profile
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full border-purple-500 text-purple-400 hover:bg-purple-500/20 justify-start"
                        >
                          <Bell className="h-4 w-4 mr-2" />
                          Notification Settings
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full border-purple-500 text-purple-400 hover:bg-purple-500/20 justify-start"
                        >
                          <Lock className="h-4 w-4 mr-2" />
                          Change Password
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="md:w-2/3">
                  <h3 className="text-xl font-semibold mb-6">Profile Information</h3>

                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="fullName">Full Name</Label>
                        <Input
                          id="fullName"
                          defaultValue="Rahul Verma"
                          className="bg-black/50 border-purple-500/30 focus-visible:ring-purple-500 mt-2"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          defaultValue="rahul.verma@example.com"
                          className="bg-black/50 border-purple-500/30 focus-visible:ring-purple-500 mt-2"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          defaultValue="+91 9876543210"
                          className="bg-black/50 border-purple-500/30 focus-visible:ring-purple-500 mt-2"
                        />
                      </div>
                      <div>
                        <Label htmlFor="location">Location</Label>
                        <Input
                          id="location"
                          defaultValue="Mumbai, India"
                          className="bg-black/50 border-purple-500/30 focus-visible:ring-purple-500 mt-2"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="bio">Bio</Label>
                      <textarea
                        id="bio"
                        rows={4}
                        defaultValue="I'm a software developer passionate about web technologies and data science. Currently learning to expand my skill set."
                        className="w-full mt-2 rounded-md border border-purple-500/30 bg-black/50 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    </div>

                    <div>
                      <h4 className="font-medium mb-4">Learning Interests</h4>
                      <div className="flex flex-wrap gap-2">
                        {[
                          "Web Development",
                          "Data Science",
                          "Mobile Development",
                          "UI/UX Design",
                          "Machine Learning",
                        ].map((interest) => (
                          <div
                            key={interest}
                            className="bg-purple-600/20 text-purple-400 px-3 py-1 rounded-full text-sm"
                          >
                            {interest}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-end gap-4">
                      <Button variant="outline" className="border-purple-500 text-purple-400 hover:bg-purple-500/20">
                        Cancel
                      </Button>
                      <Button className="bg-purple-600 hover:bg-purple-700 text-white">Save Changes</Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Recommended Courses */}
        {activeTab === "courses" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Recommended for You</h2>
              <Link href="/courses">
                <Button variant="link" className="text-purple-400 hover:text-purple-300">
                  View All
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  id: 4,
                  title: "UI/UX Design Essentials",
                  description: "Master user interface and experience design principles using Figma and Adobe XD.",
                  price: "₹5,499",
                  image: "/media/ui-ux-design.jpeg",
                  category: "Design",
                  level: "Beginner",
                  rating: 4.6,
                },
                {
                  id: 5,
                  title: "Python Programming Bootcamp",
                  description:
                    "Comprehensive Python course covering basics to advanced concepts including data structures and algorithms.",
                  price: "₹4,499",
                  image: "/media/python-bootcamp.jpeg",
                  category: "Development",
                  level: "Beginner to Intermediate",
                  rating: 4.8,
                },
                {
                  id: 6,
                  title: "Mobile App Development with Flutter",
                  description: "Build cross-platform mobile apps for iOS and Android using Flutter and Dart.",
                  price: "₹5,999",
                  image: "/media/flutter-app-development.jpeg",
                  category: "Development",
                  level: "Intermediate",
                  rating: 4.7,
                },
              ].map((course) => (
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
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-purple-400 transition-colors line-clamp-1">
                      {course.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">{course.description}</p>
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center">
                        <div className="text-yellow-400 mr-1">★</div>
                        <span className="text-gray-300">{course.rating}</span>
                      </div>
                      <div className="text-lg font-bold text-purple-400">{course.price}</div>
                    </div>
                    <Link href={`/courses/${course.id}`}>
                      <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">View Details</Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
