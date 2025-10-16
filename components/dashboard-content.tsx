"use client"

import type React from "react"

import {
  AlertTriangle,
  Clock,
  CheckCircle,
  Users,
  Calendar,
  CalendarDays,
  PartyPopper,
  GraduationCap,
  UserCog,
  Network,
  Banknote,
  DollarSign,
  TrendingDown,
  TrendingUp,
  BookOpen,
  FileText,
  AlertCircle,
  CreditCard,
  Bus,
  X,
  Target,
  ChevronLeft,
  ChevronRight,
  Plus,
} from "lucide-react"
import { useState } from "react"
import { XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, Tooltip } from "recharts"

const ChartContainer = ({
  children,
  config,
  className,
}: { children: React.ReactNode; config: any; className?: string }) => {
  return (
    <div
      className={className}
      style={{
        "--color-students": config.students.color,
        "--color-teachers": config.teachers.color,
        "--color-staff": config.staff.color,
      }}
    >
      {children}
    </div>
  )
}

export function DashboardContent() {
  const [selectedView, setSelectedView] = useState<"all" | "production" | "financial">("all")
  const [showAlerts, setShowAlerts] = useState(false)
  const [selectedItem, setSelectedItem] = useState<any>(null)
  const [showModal, setShowModal] = useState(false)
  const [eventsHolidaysView, setEventsHolidaysView] = useState<"events" | "holidays">("events")
  const [attendanceChartType, setAttendanceChartType] = useState<"daily" | "monthly">("monthly")
  const [attendanceView, setAttendanceView] = useState<"daily" | "monthly">("monthly")

  const currentDate = new Date()
  const currentMonth = currentDate.getMonth()
  const currentYear = currentDate.getFullYear()
  const today = currentDate.getDate()

  const upcomingEvents = [
    {
      id: 1,
      title: "Parent-Teacher Conference",
      date: "Dec 15, 2024",
      time: "2:00 PM - 6:00 PM",
      type: "meeting",
      color: "bg-blue-500",
      description:
        "Annual parent-teacher conference to discuss student progress and academic performance. All parents are encouraged to attend.",
      location: "Main Auditorium",
      organizer: "Ms. Johnson",
    },
    {
      id: 2,
      title: "Science Fair",
      date: "Dec 18, 2024",
      time: "9:00 AM - 3:00 PM",
      type: "event",
      color: "bg-green-500",
      description:
        "Students will showcase their science projects and experiments. Judges will evaluate projects and award prizes.",
      location: "Gymnasium",
      organizer: "Mr. Smith",
    },
    {
      id: 3,
      title: "Winter Break Begins",
      date: "Dec 20, 2024",
      time: "All Day",
      type: "holiday",
      color: "bg-purple-500",
      description: "Winter break starts today. Classes will resume on January 8th, 2025.",
      location: "School-wide",
      organizer: "Administration",
    },
    {
      id: 4,
      title: "Staff Meeting",
      date: "Dec 22, 2024",
      time: "10:00 AM - 12:00 PM",
      type: "meeting",
      color: "bg-orange-500",
      description: "Monthly staff meeting to discuss curriculum updates, student performance, and upcoming events.",
      location: "Conference Room A",
      organizer: "Principal Davis",
    },
  ]

  const holidays = [
    {
      id: 1,
      name: "Christmas Day",
      date: "Dec 25, 2024",
      type: "National Holiday",
      color: "bg-red-500",
      description: "Christmas Day is a federal holiday celebrating the birth of Jesus Christ. School will be closed.",
      significance: "Christian holiday celebrating the nativity of Jesus",
    },
    {
      id: 2,
      name: "New Year's Day",
      date: "Jan 1, 2025",
      type: "National Holiday",
      color: "bg-blue-500",
      description: "New Year's Day marks the beginning of the calendar year. School will be closed.",
      significance: "Celebration of the beginning of the new calendar year",
    },
    {
      id: 3,
      name: "Martin Luther King Jr. Day",
      date: "Jan 20, 2025",
      type: "Federal Holiday",
      color: "bg-purple-500",
      description: "A federal holiday honoring the civil rights leader Martin Luther King Jr. School will be closed.",
      significance: "Honoring the legacy of civil rights leader Martin Luther King Jr.",
    },
  ]

  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay()
  }

  const daysInMonth = getDaysInMonth(currentMonth, currentYear)
  const firstDay = getFirstDayOfMonth(currentMonth, currentYear)
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  const activeBuses = [
    {
      id: "BUS-001",
      route: "Route A - Downtown",
      status: "on-route",
      teacher: "Ms. Johnson",
      students: 42,
      progress: 75,
      eta: "8 mins",
    },
    {
      id: "BUS-007",
      route: "Route B - Suburbs",
      status: "delayed",
      teacher: "Mr. Smith",
      students: 38,
      progress: 45,
      eta: "15 mins",
    },
    {
      id: "BUS-012",
      route: "Route C - Eastside",
      status: "arrived",
      teacher: "Mrs. Davis",
      students: 35,
      progress: 100,
      eta: "Arrived",
    },
    {
      id: "BUS-018",
      route: "Route D - Westside",
      status: "on-route",
      teacher: "Mr. Wilson",
      students: 41,
      progress: 60,
      eta: "12 mins",
    },
  ]

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "on-route":
        return "bg-blue-600 text-white border-0 shadow-lg hover:shadow-xl hover:bg-blue-700"
      case "delayed":
        return "bg-red-600 text-white border-0 shadow-lg hover:shadow-xl hover:bg-red-700"
      case "arrived":
        return "bg-green-600 text-white border-0 shadow-lg hover:shadow-xl hover:bg-green-700"
      default:
        return "bg-gray-600 text-white border-0 shadow-lg hover:shadow-xl hover:bg-gray-700"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "on-route":
        return <Clock className="w-4 h-4" />
      case "delayed":
        return <AlertTriangle className="w-4 h-4" />
      case "arrived":
        return <CheckCircle className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const handleItemClick = (item: any, isHoliday = false) => {
    setSelectedItem({ ...item, isHoliday })
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setSelectedItem(null)
  }

  const attendanceData = {
    today: {
      students: { present: 1156, absent: 91, total: 1247, percentage: 92.7 },
      teachers: { present: 82, absent: 7, total: 89, percentage: 92.1 },
      nonTeaching: { present: 28, absent: 4, total: 32, percentage: 87.5 },
    },
    month: {
      students: { average: 91.2, trend: "+2.1%" },
      teachers: { average: 94.3, trend: "+1.8%" },
      nonTeaching: { average: 89.7, trend: "-0.5%" },
    },
  }

  const ongoingClasses = [
    {
      id: 1,
      subject: "Mathematics",
      grade: "Grade 10",
      teacher: "Ms. Johnson",
      room: "A-201",
      students: 28,
      time: "9:00 AM - 10:00 AM",
    },
    {
      id: 2,
      subject: "English Literature",
      grade: "Grade 12",
      teacher: "Mr. Smith",
      room: "B-105",
      students: 32,
      time: "9:00 AM - 10:00 AM",
    },
    {
      id: 3,
      subject: "Physics",
      grade: "Grade 11",
      teacher: "Dr. Wilson",
      room: "C-301",
      students: 25,
      time: "9:00 AM - 10:00 AM",
    },
    {
      id: 4,
      subject: "History",
      grade: "Grade 9",
      teacher: "Mrs. Davis",
      room: "A-102",
      students: 30,
      time: "9:00 AM - 10:00 AM",
    },
  ]

  const examSchedules = [
    {
      id: 1,
      subject: "Mathematics",
      grade: "Grade 10",
      date: "Dec 18, 2024",
      time: "10:00 AM - 12:00 PM",
      status: "upcoming",
      room: "Main Hall",
    },
    {
      id: 2,
      subject: "Chemistry",
      grade: "Grade 12",
      date: "Dec 16, 2024",
      time: "2:00 PM - 4:00 PM",
      status: "ongoing",
      room: "Lab A",
    },
    {
      id: 3,
      subject: "English",
      grade: "Grade 11",
      date: "Dec 20, 2024",
      time: "9:00 AM - 11:00 AM",
      status: "upcoming",
      room: "B Block",
    },
    {
      id: 4,
      subject: "Physics",
      grade: "Grade 12",
      date: "Dec 22, 2024",
      time: "1:00 PM - 3:00 PM",
      status: "upcoming",
      room: "Lab B",
    },
  ]

  const feePending = [
    {
      id: 1,
      student: "John Smith",
      grade: "Grade 10",
      amount: "$1,200",
      dueDate: "Dec 20, 2024",
      status: "overdue",
      contact: "john.smith@email.com",
    },
    {
      id: 2,
      student: "Emma Johnson",
      grade: "Grade 9",
      amount: "$800",
      dueDate: "Dec 25, 2024",
      status: "pending",
      contact: "emma.johnson@email.com",
    },
    {
      id: 3,
      student: "Michael Brown",
      grade: "Grade 11",
      amount: "$1,500",
      dueDate: "Jan 5, 2025",
      status: "pending",
      contact: "michael.brown@email.com",
    },
    {
      id: 4,
      student: "Sarah Davis",
      grade: "Grade 12",
      amount: "$950",
      dueDate: "Dec 15, 2024",
      status: "overdue",
      contact: "sarah.davis@email.com",
    },
  ]

  const feeStatistics = {
    totalOverdue: 2,
    overdueAmount: 2150,
    totalPending: 4,
    pendingAmount: 4450,
    totalCollected: 15600,
    collectionRate: 78,
    monthlyTarget: 20000,
    recentPayments: 3,
  }

  const dailyAttendanceData = [
    { day: "Mon", students: 92, teachers: 95, staff: 88 },
    { day: "Tue", students: 93, teachers: 96, staff: 90 },
    { day: "Wed", students: 94, teachers: 97, staff: 92 },
    { day: "Thu", students: 95, teachers: 98, staff: 94 },
    { day: "Fri", students: 96, teachers: 99, staff: 96 },
  ]

  const monthlyAttendanceData = [
    { month: "Jan", students: 87, teachers: 92, staff: 85 },
    { month: "Feb", students: 89, teachers: 94, staff: 88 },
    { month: "Mar", students: 91, teachers: 96, staff: 90 },
    { month: "Apr", students: 93, teachers: 98, staff: 92 },
    { month: "May", students: 95, teachers: 99, staff: 94 },
  ]

  return (
    <>
      <div className="p-6 bg-white min-h-screen">
        <div className="mb-6">
          <h1
            className="text-3xl font-bold bg-gradient-to-r from-[#203ee5] to-[#ff364a] bg-clip-text text-transparent"
            style={{ backgroundImage: "linear-gradient(to right, #203ee5 60%, #ff364a 40%)" }}
          >
            Golicit Academy
          </h1>
          <p className="text-slate-600 text-sm mt-1">School Management Dashboard</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Left Column - Widgets */}
          <div>
            <div className="mb-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-slate-900 relative inline-block">
                  Widgets
                  {/* Added gold theme color underline */}
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-amber-600 to-orange-600 rounded-full"></div>
                </h2>
                <button className="px-3 py-1.5 bg-amber-600 text-white text-sm font-medium rounded-lg hover:bg-amber-700 transition-all duration-200 shadow-md hover:shadow-lg flex items-center space-x-1">
                  <Plus className="w-4 h-4" />
                  <span>Add Widget</span>
                </button>
              </div>

              {/* Widget View Selector */}
              <div className="flex space-x-2 mb-4 bg-white p-1.5 rounded-xl border border-gray-200 w-fit">
                <button
                  onClick={() => setSelectedView("all")}
                  className={`px-4 py-1.5 rounded-lg font-medium transition-all duration-200 ${
                    selectedView === "all"
                      ? "bg-amber-600 text-white shadow-md"
                      : "text-slate-700 hover:text-amber-600 hover:bg-amber-50"
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setSelectedView("production")}
                  className={`px-4 py-1.5 rounded-lg font-medium transition-all duration-200 ${
                    selectedView === "production"
                      ? "bg-amber-600 text-white shadow-md"
                      : "text-slate-700 hover:text-amber-600 hover:bg-amber-50"
                  }`}
                >
                  Production
                </button>
                <button
                  onClick={() => setSelectedView("financial")}
                  className={`px-4 py-1.5 rounded-lg font-medium transition-all duration-200 ${
                    selectedView === "financial"
                      ? "bg-amber-600 text-white shadow-md"
                      : "text-slate-700 hover:text-amber-600 hover:bg-amber-50"
                  }`}
                >
                  Financial
                </button>
              </div>

              {/* Regular Widgets */}
              {(selectedView === "all" || selectedView === "production") && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-slate-600 font-medium text-xs uppercase tracking-wide">Total Students</p>
                        <p className="text-2xl font-bold text-slate-900 mt-1">1,247</p>
                        <p className="text-green-600 text-xs mt-1 font-medium">+12% this month</p>
                      </div>
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                        <GraduationCap className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-slate-600 font-medium text-xs uppercase tracking-wide">Staff Members</p>
                        <p className="text-2xl font-bold text-slate-900 mt-1">89</p>
                        <p className="text-blue-600 text-xs mt-1 font-medium">vs last week</p>
                      </div>
                      <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                        <UserCog className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-slate-600 font-medium text-xs uppercase tracking-wide">System Users</p>
                        <p className="text-2xl font-bold text-slate-900 mt-1">1,336</p>
                        <p className="text-green-600 text-xs mt-1 font-medium">uptime</p>
                      </div>
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                        <Network className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-slate-600 font-medium text-xs uppercase tracking-wide">Monthly Revenue</p>
                        <p className="text-2xl font-bold text-slate-900 mt-1">$24.5K</p>
                        <p className="text-red-600 text-xs mt-1 font-medium">high priority</p>
                      </div>
                      <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                        <Banknote className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Financial Widgets */}
              {(selectedView === "all" || selectedView === "financial") && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-slate-600 font-medium text-xs uppercase tracking-wide">Total Revenue</p>
                        <p className="text-2xl font-bold text-slate-900 mt-1">$156.2K</p>
                        <p className="text-green-600 text-xs mt-1 font-medium">+18% vs last month</p>
                      </div>
                      <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                        <DollarSign className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-slate-600 font-medium text-xs uppercase tracking-wide">Expenses</p>
                        <p className="text-2xl font-bold text-slate-900 mt-1">$89.4K</p>
                        <p className="text-orange-600 text-xs mt-1 font-medium">+5% operational costs</p>
                      </div>
                      <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center">
                        <TrendingDown className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-slate-600 font-medium text-xs uppercase tracking-wide">Net Profit</p>
                        <p className="text-2xl font-bold text-slate-900 mt-1">$66.8K</p>
                        <p className="text-green-600 text-xs mt-1 font-medium">+23% growth</p>
                      </div>
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                        <TrendingUp className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Calendar */}
          <div className="flex flex-col h-full">
            <div className="mb-3">
              <h2 className="text-lg font-bold text-slate-900 relative inline-block">
                Calendar
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-amber-600 to-orange-600 rounded-full"></div>
              </h2>
            </div>

            <div className="bg-white p-3 rounded-xl shadow-lg border border-gray-100 flex-1">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-1.5">
                  <div className="w-5 h-5 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center">
                    <Calendar className="w-2.5 h-2.5 text-white" />
                  </div>
                  <span>Calendar</span>
                </h3>
                <button className="px-2 py-1 bg-amber-600 text-white text-xs font-medium rounded-lg hover:bg-amber-700 transition-all duration-200 shadow-md hover:shadow-lg flex items-center space-x-1">
                  <Plus className="w-2.5 h-2.5" />
                  <span>Event</span>
                </button>
              </div>

              {/* Calendar Grid */}
              <div className="space-y-2">
                {/* Calendar Header */}
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-semibold text-slate-700">December 2024</h4>
                  <div className="flex space-x-0.5">
                    <button className="p-0.5 hover:bg-gray-100 rounded">
                      <ChevronLeft className="w-3.5 h-3.5 text-slate-600" />
                    </button>
                    <button className="p-0.5 hover:bg-gray-100 rounded">
                      <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                    </button>
                  </div>
                </div>

                {/* Days of Week */}
                <div className="grid grid-cols-7 gap-0.5 text-center">
                  {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
                    <div key={index} className="text-[10px] font-medium text-slate-500 p-0.5">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar Days */}
                <div className="grid grid-cols-7 gap-0.5">
                  {/* Previous month days */}
                  {[29, 30].map((day) => (
                    <div key={`prev-${day}`} className="text-[10px] text-slate-400 p-0.5 text-center">
                      {day}
                    </div>
                  ))}

                  {/* Current month days */}
                  {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                    <div
                      key={day}
                      className={`text-[10px] p-0.5 text-center rounded cursor-pointer transition-colors ${
                        day === 18
                          ? "bg-amber-600 text-white font-semibold shadow-sm"
                          : day === 25
                            ? "bg-red-100 text-red-700 font-medium"
                            : "text-slate-700 hover:bg-gray-100"
                      }`}
                    >
                      {day}
                    </div>
                  ))}

                  {/* Next month days */}
                  {[1, 2, 3, 4].map((day) => (
                    <div key={`next-${day}`} className="text-[10px] text-slate-400 p-0.5 text-center">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar Legend */}
                <div className="flex items-center justify-center space-x-3 pt-1.5 border-t border-gray-100">
                  <div className="flex items-center space-x-0.5">
                    <div className="w-1.5 h-1.5 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full"></div>
                    <span className="text-[10px] text-slate-600">Today</span>
                  </div>
                  <div className="flex items-center space-x-0.5">
                    <div className="w-1.5 h-1.5 bg-red-400 rounded-full"></div>
                    <span className="text-[10px] text-slate-600">Holiday</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Second Row - Attendance and Events */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Left Column - Attendance Overview */}
          <div>
            <div className="relative mb-4 p-4 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-2xl border border-blue-100">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold bg-gradient-to-r from-amber-600 via-yellow-600 to-orange-600 bg-clip-text text-transparent mb-1">
                    Attendance Overview
                  </h2>
                  <p className="text-slate-600 text-xs">Real-time attendance tracking and analytics</p>
                </div>
              </div>
              <div className="absolute top-3 right-12">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg">
                  <Users className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center">
                    <Users className="w-3 h-3 text-white" />
                  </div>
                  <span>Monthly Attendance</span>
                </h3>
              </div>

              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyAttendanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#64748b" }} axisLine={{ stroke: "#e2e8f0" }} />
                    <YAxis tick={{ fontSize: 10, fill: "#64748b" }} axisLine={{ stroke: "#e2e8f0" }} />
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
                      dataKey="students"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      dot={{ fill: "#3b82f6", strokeWidth: 2, r: 3 }}
                      name="Students"
                    />
                    <Line
                      type="monotone"
                      dataKey="teachers"
                      stroke="#10b981"
                      strokeWidth={2}
                      dot={{ fill: "#10b981", strokeWidth: 2, r: 3 }}
                      name="Teachers"
                    />
                    <Line
                      type="monotone"
                      dataKey="staff"
                      stroke="#f59e0b"
                      strokeWidth={2}
                      dot={{ fill: "#f59e0b", strokeWidth: 2, r: 3 }}
                      name="Staff"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="flex items-center space-x-2 text-xs">
                <div className="flex items-center space-x-1 px-2 py-1 bg-amber-50 rounded-full border border-amber-200">
                  <div className="w-2 h-2 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full"></div>
                  <span className="text-amber-700 font-medium">Students</span>
                </div>
                <div className="flex items-center space-x-1 px-2 py-1 bg-green-50 rounded-full border border-green-200">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-green-700 font-medium">Teachers</span>
                </div>
                <div className="flex items-center space-x-1 px-2 py-1 bg-blue-50 rounded-full border border-blue-200">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-blue-700 font-medium">Staff</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Events */}
          <div>
            <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-lg flex items-center justify-center">
                    <CalendarDays className="w-3 h-3 text-white" />
                  </div>
                  <span>Events & Holidays</span>
                </h3>
              </div>

              <div className="flex space-x-1 mb-4 bg-gray-100 p-1 rounded-lg">
                <button
                  onClick={() => setEventsHolidaysView("events")}
                  className={`flex-1 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
                    eventsHolidaysView === "events"
                      ? "bg-amber-600 text-white shadow-sm"
                      : "text-slate-700 hover:text-amber-600 hover:bg-amber-50"
                  }`}
                >
                  Events
                </button>
                <button
                  onClick={() => setEventsHolidaysView("holidays")}
                  className={`flex-1 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
                    eventsHolidaysView === "holidays"
                      ? "bg-amber-600 text-white shadow-sm"
                      : "text-slate-700 hover:text-amber-600 hover:bg-amber-50"
                  }`}
                >
                  Holidays
                </button>
              </div>

              <div className="space-y-3">
                {eventsHolidaysView === "events" ? (
                  <div>
                    <h4 className="text-xs font-semibold text-slate-700 mb-2 flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                      <span>Upcoming Events</span>
                    </h4>
                    <div className="space-y-2 max-h-96 overflow-y-auto">
                      {upcomingEvents.map((event) => (
                        <div
                          key={event.id}
                          onClick={() => handleItemClick(event)}
                          className="flex items-start space-x-2 p-2 bg-slate-50 rounded-lg hover:bg-amber-50 transition-colors cursor-pointer hover:shadow-md border border-transparent hover:border-amber-200"
                        >
                          <div className={`w-2 h-2 ${event.color} rounded-full mt-1.5 flex-shrink-0`}></div>
                          <div className="flex-1 min-w-0">
                            <h5 className="font-semibold text-slate-900 text-xs truncate">{event.title}</h5>
                            <p className="text-xs text-slate-600">{event.date}</p>
                            <p className="text-xs text-slate-500">{event.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <h4 className="text-xs font-semibold text-slate-700 mb-2 flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                      <span>Upcoming Holidays</span>
                    </h4>
                    <div className="space-y-2 max-h-96 overflow-y-auto">
                      {holidays.map((holiday) => (
                        <div
                          key={holiday.id}
                          onClick={() => handleItemClick(holiday, true)}
                          className="flex items-start space-x-2 p-2 bg-slate-50 rounded-lg hover:bg-amber-50 transition-colors cursor-pointer hover:shadow-md border border-transparent hover:border-amber-200"
                        >
                          <div className={`w-2 h-2 ${holiday.color} rounded-full mt-1.5 flex-shrink-0`}></div>
                          <div className="flex-1 min-w-0">
                            <h5 className="font-semibold text-slate-900 text-xs truncate">{holiday.name}</h5>
                            <p className="text-xs text-slate-600">{holiday.date}</p>
                            <p className="text-xs text-slate-500">{holiday.type}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Academic Activities Section */}
        <div className="mb-6">
          <div className="relative mb-4 p-4 bg-gradient-to-r from-green-50 via-emerald-50 to-teal-50 rounded-2xl border border-green-100">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent mb-1">
                  Academic Activities
                </h2>
                <p className="text-slate-600 text-xs">Live classroom and examination tracking</p>
              </div>
            </div>
            <div className="absolute top-3 right-12">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center shadow-lg">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Ongoing Classes */}
            <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                  <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <Clock className="w-3 h-3 text-white" />
                  </div>
                  <span>Ongoing Classes</span>
                </h3>
                <div className="flex items-center space-x-2 bg-green-100 px-2 py-0.5 rounded-full">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-green-700 text-xs font-medium">Live</span>
                </div>
              </div>

              <div className="space-y-3">
                {ongoingClasses.map((classItem) => (
                  <div
                    key={classItem.id}
                    className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-100 hover:shadow-md transition-all duration-200"
                  >
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900 text-sm">{classItem.subject}</h4>
                      <p className="text-xs text-slate-600">
                        {classItem.grade} • {classItem.teacher}
                      </p>
                      <p className="text-xs text-slate-500">
                        {classItem.room} • {classItem.students} students
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-medium text-blue-600">{classItem.time}</p>
                      <div className="flex items-center space-x-1 mt-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-xs text-green-600 font-medium">Active</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Exam Schedules */}
            <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                  <div className="w-7 h-7 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <FileText className="w-3 h-3 text-white" />
                  </div>
                  <span>Exam Schedules</span>
                </h3>
                <div className="flex items-center space-x-2 bg-purple-100 px-2 py-0.5 rounded-full">
                  <span className="text-purple-700 text-xs font-medium">
                    {examSchedules.filter((exam) => exam.status === "ongoing").length} Ongoing
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                {examSchedules.map((exam) => (
                  <div
                    key={exam.id}
                    className={`p-3 rounded-lg border transition-all duration-200 hover:shadow-md ${
                      exam.status === "ongoing"
                        ? "bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200"
                        : "bg-gradient-to-r from-gray-50 to-slate-50 border-gray-200"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-900 text-sm">{exam.subject}</h4>
                        <p className="text-xs text-slate-600">{exam.grade}</p>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          exam.status === "ongoing" ? "bg-purple-100 text-purple-700" : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {exam.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>{exam.date}</span>
                      <span>{exam.time}</span>
                      <span>{exam.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Fee Management Section */}
        <div className="mb-6">
          <div className="relative mb-4 p-4 bg-gradient-to-r from-amber-50 via-yellow-50 to-orange-50 rounded-2xl border border-amber-100">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-amber-600 via-yellow-600 to-orange-600 bg-clip-text text-transparent mb-1">
                  Fee Management
                </h2>
                <p className="text-slate-600 text-xs">Track pending payments and fee collection status</p>
              </div>
            </div>
            <div className="absolute top-3 right-12">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg">
                <CreditCard className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              {/* Overdue Statistics */}
              <div className="p-3 rounded-lg bg-gradient-to-r from-red-50 to-pink-50 border border-red-200">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center">
                    <AlertCircle className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-red-700 text-xs font-medium bg-red-100 px-2 py-0.5 rounded-full">Overdue</span>
                </div>
                <div>
                  <p className="text-lg font-bold text-red-700">{feeStatistics.totalOverdue}</p>
                  <p className="text-xs text-slate-600">Students</p>
                  <p className="text-sm font-semibold text-red-600">${feeStatistics.overdueAmount.toLocaleString()}</p>
                </div>
              </div>

              {/* Pending Statistics */}
              <div className="p-3 rounded-lg bg-gradient-to-r from-yellow-50 to-amber-50 border border-yellow-200">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-lg flex items-center justify-center">
                    <Clock className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-yellow-700 text-xs font-medium bg-yellow-100 px-2 py-0.5 rounded-full">
                    Pending
                  </span>
                </div>
                <div>
                  <p className="text-lg font-bold text-yellow-700">{feeStatistics.totalPending}</p>
                  <p className="text-xs text-slate-600">Total</p>
                  <p className="text-sm font-semibold text-yellow-600">
                    ${feeStatistics.pendingAmount.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Collection Rate */}
              <div className="p-3 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-green-700 text-xs font-medium bg-green-100 px-2 py-0.5 rounded-full">Rate</span>
                </div>
                <div>
                  <p className="text-lg font-bold text-green-700">{feeStatistics.collectionRate}%</p>
                  <p className="text-xs text-slate-600">Collection</p>
                  <p className="text-sm font-semibold text-green-600">
                    ${feeStatistics.totalCollected.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Monthly Target */}
              <div className="p-3 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                    <Target className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-blue-700 text-xs font-medium bg-blue-100 px-2 py-0.5 rounded-full">Target</span>
                </div>
                <div>
                  <p className="text-lg font-bold text-blue-700">${feeStatistics.monthlyTarget.toLocaleString()}</p>
                  <p className="text-xs text-slate-600">Monthly</p>
                  <p className="text-sm font-semibold text-blue-600">{feeStatistics.recentPayments} Recent</p>
                </div>
              </div>
            </div>

            {/* Progress Bar for Collection Rate */}
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-700">Monthly Collection Progress</span>
                <span className="text-sm text-slate-600">{feeStatistics.collectionRate}% of target</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-green-500 to-emerald-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${feeStatistics.collectionRate}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="relative mb-4 p-4 bg-gradient-to-r from-cyan-50 via-blue-50 to-indigo-50 rounded-2xl border border-cyan-100">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent mb-1">
                  Bus Tracking
                </h2>
                <p className="text-slate-600 text-xs">Real-time school bus location and status monitoring</p>
              </div>
            </div>
            <div className="absolute top-3 right-12">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-indigo-600 rounded-full flex items-center justify-center shadow-lg">
                <Bus className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {activeBuses.map((bus) => (
              <div
                key={bus.id}
                className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                      <Bus className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">{bus.id}</h3>
                      <p className="text-xs text-slate-600">{bus.teacher}</p>
                    </div>
                  </div>
                  <button
                    className={`px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getStatusStyle(bus.status)}`}
                  >
                    {getStatusIcon(bus.status)}
                    <span className="capitalize">{bus.status.replace("-", " ")}</span>
                  </button>
                </div>

                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-medium text-slate-900">{bus.route}</p>
                    <p className="text-xs text-slate-600">{bus.students} students</p>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-500">Progress</span>
                      <span className="text-xs font-medium text-slate-700">{bus.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          bus.status === "on-route"
                            ? "bg-gradient-to-r from-blue-500 to-blue-600"
                            : bus.status === "delayed"
                              ? "bg-gradient-to-r from-red-500 to-red-600"
                              : "bg-gradient-to-r from-green-500 to-green-600"
                        }`}
                        style={{ width: `${bus.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-1 border-t border-gray-100">
                    <span className="text-xs text-slate-500">ETA</span>
                    <span className="text-sm font-bold text-slate-900">{bus.eta}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal for Events/Holidays */}
        {showModal && selectedItem && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4"
            style={{ zIndex: 9999 }}
          >
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-slate-900">
                    {selectedItem.isHoliday ? selectedItem.name : selectedItem.title}
                  </h3>
                  <button
                    onClick={closeModal}
                    className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
                  >
                    <X className="w-4 h-4 text-gray-600" />
                  </button>
                </div>

                <div className="space-y-4">
                  {selectedItem.isHoliday ? (
                    <>
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 ${selectedItem.color} rounded-lg flex items-center justify-center`}>
                          <PartyPopper className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{selectedItem.type}</p>
                          <p className="text-sm text-slate-600">{selectedItem.date}</p>
                        </div>
                      </div>
                      <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                        <h4 className="font-semibold text-amber-800 mb-2">Description</h4>
                        <p className="text-sm text-amber-700">{selectedItem.description}</p>
                      </div>
                      <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                        <h4 className="font-semibold text-purple-800 mb-2">Significance</h4>
                        <p className="text-sm text-purple-700">{selectedItem.significance}</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 ${selectedItem.color} rounded-lg flex items-center justify-center`}>
                          <Calendar className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900 capitalize">{selectedItem.type}</p>
                          <p className="text-sm text-slate-600">{selectedItem.date}</p>
                        </div>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                        <h4 className="font-semibold text-blue-800 mb-2">Description</h4>
                        <p className="text-sm text-blue-700">{selectedItem.description}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                          <h4 className="font-semibold text-green-800 text-sm mb-1">Time</h4>
                          <p className="text-sm text-green-700">{selectedItem.time}</p>
                        </div>
                        <div className="bg-purple-50 p-3 rounded-lg border border-purple-200">
                          <h4 className="font-semibold text-purple-800 text-sm mb-1">Location</h4>
                          <p className="text-sm text-purple-700">{selectedItem.location}</p>
                        </div>
                      </div>
                      <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                        <h4 className="font-semibold text-orange-800 mb-2">Organizer</h4>
                        <p className="text-sm text-orange-700">{selectedItem.organizer}</p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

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
                  Privacy Policy
                </a>
                <span>•</span>
                <a href="#" className="hover:text-amber-600 transition-colors">
                  Terms of Service
                </a>
                <span>•</span>
                <a href="#" className="hover:text-amber-600 transition-colors">
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
