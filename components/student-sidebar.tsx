"use client"

import {
  LayoutDashboard,
  BookOpen,
  FileText,
  Award,
  DollarSign,
  Library,
  Bell,
  MessageCircle,
  Settings,
  ChevronLeft,
  ChevronRight,
  Clock,
  ChevronDown,
  LogOut,
  Key,
} from "lucide-react"
import { useState } from "react"

const navigationItems = [
  { name: "dashboard", icon: LayoutDashboard, href: "/student-dashboard", active: true },
  { name: "my subjects & timetable", icon: BookOpen, href: "/student-dashboard/subjects" },
  { name: "assignments & submissions", icon: FileText, href: "/student-dashboard/assignments" },
  { name: "attendance", icon: Clock, href: "/student-dashboard/attendance" },
  { name: "exams & results", icon: Award, href: "/student-dashboard/exams" },
  { name: "fees & payments", icon: DollarSign, href: "/student-dashboard/fees" },
  { name: "library & resources", icon: Library, href: "/student-dashboard/library" },
  { name: "notices & events", icon: Bell, href: "/student-dashboard/notices" },
  { name: "messaging", icon: MessageCircle, href: "/student-dashboard/messaging" },
  { name: "settings", icon: Settings, href: "/student-dashboard/settings" },
]

export function StudentSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)

  return (
    <div
      className={`fixed left-0 top-0 h-screen bg-white border-r border-gray-200 shadow-lg transition-all duration-300 flex flex-col ${isCollapsed ? "w-16" : "w-64"}`}
      style={{ zIndex: 60 }} // increased z-index from 40 to 60 so sidebar appears above header
    >
      {/* Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-6 bg-white border border-gray-200 rounded-full p-1 shadow-md hover:shadow-lg transition-all duration-300"
      >
        {isCollapsed ? (
          <ChevronRight className="w-4 h-4 text-gray-600" />
        ) : (
          <ChevronLeft className="w-4 h-4 text-gray-600" />
        )}
      </button>

      {!isCollapsed && (
        <div className="p-4 border-b border-gray-200">
          <h1 className="text-xl font-bold bg-gradient-to-r from-[#203EE5] to-[#FF364A] bg-clip-text text-transparent">
            Golicit Academy
          </h1>
        </div>
      )}

      {/* Navigation Items */}
      <div className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navigationItems.map((item) => {
          const Icon = item.icon
          return (
            <a
              key={item.name}
              href={item.href}
              className={`flex items-center space-x-3 p-3 rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-md font-medium ${
                item.active
                  ? "bg-[#203EE5] text-white shadow-lg border-r-4 border-[#FF364A]"
                  : "text-gray-800 hover:bg-gray-100 hover:text-[#203EE5]"
              }`}
              title={isCollapsed ? item.name : ""}
            >
              <Icon className={`w-5 h-5 flex-shrink-0 ${item.active ? "text-white" : "text-gray-800"}`} />
              {!isCollapsed && (
                <span className={`text-sm ${item.active ? "text-white" : "text-gray-800"}`}>{item.name}</span>
              )}
            </a>
          )
        })}
      </div>

      {!isCollapsed && (
        <div className="border-t border-gray-200 p-4">
          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-gray-100 transition-all duration-300"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#203EE5] to-[#FF364A] flex items-center justify-center text-white font-bold">
                  AJ
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-gray-800">Alex Johnson</p>
                  <p className="text-xs text-gray-500">Class 10-A</p>
                </div>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-gray-600 transition-transform duration-300 ${isProfileOpen ? "rotate-180" : ""}`}
              />
            </button>

            {/* Dropdown Menu */}
            {isProfileOpen && (
              <div className="absolute bottom-full left-0 right-0 mb-2 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
                <a
                  href="/student-dashboard/settings"
                  className="flex items-center space-x-3 p-3 hover:bg-gray-100 transition-all duration-300"
                >
                  <Settings className="w-4 h-4 text-gray-600" />
                  <span className="text-sm text-gray-800">Settings</span>
                </a>
                <a
                  href="/student-dashboard/change-password"
                  className="flex items-center space-x-3 p-3 hover:bg-gray-100 transition-all duration-300"
                >
                  <Key className="w-4 h-4 text-gray-600" />
                  <span className="text-sm text-gray-800">Change Password</span>
                </a>
                <button className="w-full flex items-center space-x-3 p-3 hover:bg-gray-100 transition-all duration-300 text-red-600">
                  <LogOut className="w-4 h-4" />
                  <span className="text-sm">Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
