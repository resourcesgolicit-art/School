"use client"

import {
  Clock,
  CheckCircle,
  Calendar,
  BookOpen,
  FileText,
  TrendingUp,
  Award,
  Bell,
  Download,
  Send,
  FileCheck,
  Target,
  X,
  CalendarCheck,
  CalendarX,
  DollarSign,
} from "lucide-react"
import { useState } from "react"
import { XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, Tooltip } from "recharts"

export function StudentDashboardContent() {
  const [showModal, setShowModal] = useState(false)
  const [selectedItem, setSelectedItem] = useState<any>(null)

  const currentDate = new Date()
  const studentName = "Alex Johnson"
  const studentClass = "Grade 10-A"
  const rollNumber = "2024-STU-1247"

  // Attendance data
  const attendancePercentage = 94.5
  const presentDays = 85
  const absentDays = 5
  const totalDays = 90

  // Upcoming assignments
  const upcomingAssignments = [
    {
      id: 1,
      subject: "Mathematics",
      title: "Calculus Problem Set",
      dueDate: "Dec 20, 2024",
      status: "pending",
      priority: "high",
    },
    {
      id: 2,
      subject: "English",
      title: "Essay on Shakespeare",
      dueDate: "Dec 22, 2024",
      status: "in-progress",
      priority: "medium",
    },
    {
      id: 3,
      subject: "Physics",
      title: "Lab Report - Motion",
      dueDate: "Dec 18, 2024",
      status: "submitted",
      priority: "low",
    },
    {
      id: 4,
      subject: "Chemistry",
      title: "Chemical Reactions Quiz",
      dueDate: "Dec 25, 2024",
      status: "pending",
      priority: "medium",
    },
  ]

  // Exam schedule
  const examSchedule = [
    {
      id: 1,
      subject: "Mathematics",
      date: "Dec 18, 2024",
      time: "10:00 AM - 12:00 PM",
      room: "Main Hall",
      syllabus: "Chapters 1-5",
    },
    {
      id: 2,
      subject: "English Literature",
      date: "Dec 20, 2024",
      time: "9:00 AM - 11:00 AM",
      room: "B Block",
      syllabus: "Poetry & Drama",
    },
    {
      id: 3,
      subject: "Physics",
      date: "Dec 22, 2024",
      time: "1:00 PM - 3:00 PM",
      room: "Lab B",
      syllabus: "Mechanics & Waves",
    },
  ]

  // Recent grades
  const recentGrades = [
    { subject: "Mathematics", grade: "A", marks: 92, total: 100, date: "Dec 10" },
    { subject: "English", grade: "A-", marks: 88, total: 100, date: "Dec 8" },
    { subject: "Physics", grade: "B+", marks: 85, total: 100, date: "Dec 5" },
    { subject: "Chemistry", grade: "A", marks: 90, total: 100, date: "Dec 3" },
  ]

  // Notices and announcements
  const notices = [
    {
      id: 1,
      title: "Winter Break Schedule",
      date: "Dec 15, 2024",
      type: "announcement",
      priority: "high",
      content: "Winter break will begin on December 20th. Classes resume on January 8th, 2025.",
    },
    {
      id: 2,
      title: "Science Fair Registration",
      date: "Dec 14, 2024",
      type: "event",
      priority: "medium",
      content: "Register for the annual science fair by December 18th. Showcase your projects!",
    },
    {
      id: 3,
      title: "Library Book Return Reminder",
      date: "Dec 12, 2024",
      type: "reminder",
      priority: "low",
      content: "Please return all borrowed books before the winter break begins.",
    },
  ]

  // Grade performance data
  const gradeData = [
    { month: "Aug", average: 82 },
    { month: "Sep", average: 85 },
    { month: "Oct", average: 88 },
    { month: "Nov", average: 90 },
    { month: "Dec", average: 92 },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-red-100 text-red-700 border-red-200"
      case "in-progress":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "submitted":
        return "bg-green-100 text-green-700 border-green-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500"
      case "medium":
        return "bg-yellow-500"
      case "low":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const handleItemClick = (item: any) => {
    setSelectedItem(item)
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setSelectedItem(null)
  }

  return (
    <>
      <div className="p-6 bg-white min-h-screen">
        {/* Welcome Card */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Welcome back, {studentName}</h2>
          <p className="text-slate-500 text-sm mt-1">
            {currentDate.toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>

        {/* First Row - Quick Stats and Attendance */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Quick Stats Cards */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-2 gap-4">
              {/* Fee Pending widget */}
              <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:scale-105 text-left">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-600 font-medium text-xs uppercase tracking-wide">Fee Pending</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">₹12,500</p>
                    <p className="text-orange-600 text-xs mt-1 font-medium">Due by Dec 31</p>
                  </div>
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl flex items-center justify-center">
                    <DollarSign className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:scale-105 text-left">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-600 font-medium text-xs uppercase tracking-wide">Pending Tasks</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">
                      {upcomingAssignments.filter((a) => a.status === "pending").length}
                    </p>
                    <p className="text-red-600 text-xs mt-1 font-medium">Due this week</p>
                  </div>
                  <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center">
                    <FileText className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:scale-105 text-left">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-600 font-medium text-xs uppercase tracking-wide">Upcoming Exams</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">{examSchedule.length}</p>
                    <p className="text-blue-600 text-xs mt-1 font-medium">This month</p>
                  </div>
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                    <BookOpen className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:scale-105 text-left">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-600 font-medium text-xs uppercase tracking-wide">Average Grade</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">A-</p>
                    <p className="text-green-600 text-xs mt-1 font-medium">+5% improvement</p>
                  </div>
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                    <Award className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-emerald-500 via-green-500 to-teal-500 p-6 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
              {/* Decorative background elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                    <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                    <span>Attendance</span>
                  </h3>
                  <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full">
                    <span className="text-xs font-semibold text-white">This Month</span>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center py-4">
                  {/* Enhanced progress ring with glow effect */}
                  <div className="relative w-36 h-36 mb-6">
                    <svg className="w-36 h-36 transform -rotate-90 drop-shadow-2xl">
                      <circle cx="72" cy="72" r="64" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="10" fill="none" />
                      <circle
                        cx="72"
                        cy="72"
                        r="64"
                        stroke="white"
                        strokeWidth="10"
                        fill="none"
                        strokeDasharray={`${(attendancePercentage / 100) * 402.12} 402.12`}
                        strokeLinecap="round"
                        className="transition-all duration-1000 drop-shadow-lg"
                        style={{ filter: "drop-shadow(0 0 8px rgba(255, 255, 255, 0.8))" }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-white drop-shadow-lg">{attendancePercentage}%</p>
                        <p className="text-sm text-white/90 mt-1 font-medium">Excellent!</p>
                      </div>
                    </div>
                  </div>

                  {/* Enhanced stats cards */}
                  <div className="grid grid-cols-2 gap-3 w-full">
                    <div className="text-center p-4 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg hover:scale-105 transition-transform duration-200">
                      <div className="flex items-center justify-center mb-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                          <CalendarCheck className="w-4 h-4 text-white" />
                        </div>
                      </div>
                      <p className="text-3xl font-bold bg-gradient-to-br from-green-600 to-emerald-600 bg-clip-text text-transparent">
                        {presentDays}
                      </p>
                      <p className="text-xs text-slate-600 font-medium mt-1">Days Present</p>
                    </div>
                    <div className="text-center p-4 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg hover:scale-105 transition-transform duration-200">
                      <div className="flex items-center justify-center mb-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-rose-600 rounded-lg flex items-center justify-center">
                          <CalendarX className="w-4 h-4 text-white" />
                        </div>
                      </div>
                      <p className="text-3xl font-bold bg-gradient-to-br from-red-600 to-rose-600 bg-clip-text text-transparent">
                        {absentDays}
                      </p>
                      <p className="text-xs text-slate-600 font-medium mt-1">Days Absent</p>
                    </div>
                  </div>

                  {/* Total days indicator */}
                  <div className="mt-4 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">
                    <p className="text-sm text-white font-medium">Total: {totalDays} days</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions Section */}
        <div className="mb-6">
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center space-x-2">
              <div className="w-7 h-7 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center">
                <Target className="w-4 h-4 text-white" />
              </div>
              <span>Quick Actions</span>
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <button className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 hover:shadow-lg transition-all duration-300 hover:scale-105 text-left">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center mb-3">
                  <Send className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-semibold text-slate-900 text-sm">Submit Assignment</h4>
                <p className="text-xs text-slate-600 mt-1">Upload your work</p>
              </button>

              <button className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200 hover:shadow-lg transition-all duration-300 hover:scale-105 text-left">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center mb-3">
                  <Download className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-semibold text-slate-900 text-sm">Download Admit Card</h4>
                <p className="text-xs text-slate-600 mt-1">For upcoming exams</p>
              </button>

              <button className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200 hover:shadow-lg transition-all duration-300 hover:scale-105 text-left">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mb-3">
                  <FileCheck className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-semibold text-slate-900 text-sm">View Report Card</h4>
                <p className="text-xs text-slate-600 mt-1">Check your grades</p>
              </button>

              <button className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-200 hover:shadow-lg transition-all duration-300 hover:scale-105 text-left">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center mb-3">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-semibold text-slate-900 text-sm">Request Leave</h4>
                <p className="text-xs text-slate-600 mt-1">Apply for absence</p>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Notices & Announcements */}
          <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                  <Bell className="w-4 h-4 text-white" />
                </div>
                <span>Notices & Events</span>
              </h3>
            </div>

            <div className="space-y-3">
              {notices.map((notice) => (
                <div
                  key={notice.id}
                  onClick={() => handleItemClick(notice)}
                  className="p-3 bg-gradient-to-r from-gray-50 to-slate-50 rounded-lg border border-gray-200 hover:shadow-md transition-all duration-200 cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900 text-sm">{notice.title}</h4>
                      <p className="text-xs text-slate-600 mt-1">{notice.content}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mt-2">
                    <span className="capitalize">{notice.type}</span>
                    <span>{notice.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Assignments */}
          <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                <div className="w-7 h-7 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center">
                  <FileText className="w-4 h-4 text-white" />
                </div>
                <span>Assignments & Submissions</span>
              </h3>
            </div>

            <div className="space-y-3">
              {upcomingAssignments.map((assignment) => (
                <div
                  key={assignment.id}
                  onClick={() => handleItemClick(assignment)}
                  className="p-3 bg-gradient-to-r from-gray-50 to-slate-50 rounded-lg border border-gray-200 hover:shadow-md transition-all duration-200 cursor-pointer hover:border-amber-200"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <div className={`w-2 h-2 ${getPriorityColor(assignment.priority)} rounded-full`}></div>
                        <h4 className="font-semibold text-slate-900 text-sm">{assignment.title}</h4>
                      </div>
                      <p className="text-xs text-slate-600">{assignment.subject}</p>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(assignment.status)}`}
                    >
                      {assignment.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>Due: {assignment.dueDate}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <div className="w-7 h-7 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              <span>Performance Trend</span>
            </h3>
          </div>

          {/* Performance Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <h4 className="text-sm font-semibold text-slate-700 mb-3">Average Grade Trend</h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={gradeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748b" }} axisLine={{ stroke: "#e2e8f0" }} />
                    <YAxis tick={{ fontSize: 12, fill: "#64748b" }} axisLine={{ stroke: "#e2e8f0" }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "1px solid #e2e8f0",
                        borderRadius: "8px",
                        fontSize: "12px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="average"
                      stroke="#10b981"
                      strokeWidth={3}
                      dot={{ fill: "#10b981", strokeWidth: 2, r: 4 }}
                      name="Average"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* View Grades Button */}
            <div className="lg:col-span-1 flex items-center justify-center">
              <button className="w-full h-full min-h-[200px] bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border-2 border-green-200 hover:border-green-400 hover:shadow-xl transition-all duration-300 hover:scale-105 flex flex-col items-center justify-center space-y-4 p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div className="text-center">
                  <h4 className="text-xl font-bold text-slate-900 mb-2">View All Grades</h4>
                  <p className="text-sm text-slate-600">Check your complete grade history</p>
                </div>
                <div className="flex items-center space-x-2 text-green-600 font-semibold">
                  <span>View Details</span>
                  <TrendingUp className="w-4 h-4" />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Modal for Details */}
        {showModal && selectedItem && (
          <div
            className="fixed inset-0 flex items-center justify-center p-4"
            style={{ zIndex: 9999, backgroundColor: "rgba(0, 0, 0, 0.5)" }}
          >
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-slate-900">{selectedItem.title || selectedItem.subject}</h3>
                  <button
                    onClick={closeModal}
                    className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
                  >
                    <X className="w-4 h-4 text-gray-600" />
                  </button>
                </div>

                <div className="space-y-4">
                  {selectedItem.content ? (
                    <>
                      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                        <h4 className="font-semibold text-blue-800 mb-2">Details</h4>
                        <p className="text-sm text-blue-700">{selectedItem.content}</p>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Type:</span>
                        <span className="font-medium text-slate-900 capitalize">{selectedItem.type}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Date:</span>
                        <span className="font-medium text-slate-900">{selectedItem.date}</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                        <h4 className="font-semibold text-amber-800 mb-2">Assignment Details</h4>
                        <p className="text-sm text-amber-700">Subject: {selectedItem.subject}</p>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Due Date:</span>
                        <span className="font-medium text-slate-900">{selectedItem.dueDate}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Status:</span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(selectedItem.status)}`}
                        >
                          {selectedItem.status}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-slate-50 to-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-600 via-yellow-600 to-orange-600 bg-clip-text text-transparent mb-2">
                Golicit Academy
              </h3>
              <p className="text-sm text-slate-600">Empowering Education Through Innovation</p>
            </div>

            <div className="flex flex-col items-center md:items-end space-y-2">
              <p className="text-sm text-slate-600">© 2025 Golicit Academy. All rights reserved.</p>
              <div className="flex items-center space-x-4 text-xs text-slate-500">
                <a href="#" className="hover:text-amber-600 transition-colors">
                  Student Helpdesk
                </a>
                <span>•</span>
                <a href="#" className="hover:text-amber-600 transition-colors">
                  Privacy Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
