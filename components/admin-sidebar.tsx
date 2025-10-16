"use client"

import {
  LayoutDashboard,
  Users,
  BookOpen,
  DollarSign,
  UserCheck,
  Bus,
  MessageCircle,
  Shield,
  Cog,
  Database,
  GraduationCap,
  Calendar,
  FileText,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { useState } from "react"

const navigationItems = [
  { name: "dashboard", icon: LayoutDashboard, href: "/dashboard", active: true },
  { name: "student management", icon: GraduationCap, href: "/dashboard/students" },
  { name: "staff & teachers", icon: Users, href: "/dashboard/users" },
  { name: "academic modules", icon: BookOpen, href: "/dashboard/modules" },
  { name: "attendance tracking", icon: Calendar, href: "/dashboard/attendance" },
  { name: "finance & fees", icon: DollarSign, href: "/dashboard/finance" },
  { name: "hr & payroll", icon: UserCheck, href: "/dashboard/hr" },
  { name: "school transport", icon: Bus, href: "/dashboard/transport" },
  { name: "communication hub", icon: MessageCircle, href: "/dashboard/communication" },
  { name: "reports & analytics", icon: FileText, href: "/dashboard/reports" },
  { name: "security & audit", icon: Shield, href: "/dashboard/audit" },
  { name: "system settings", icon: Cog, href: "/dashboard/settings" },
  { name: "backup & restore", icon: Database, href: "/dashboard/backup" },
]

export function AdminSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <div
      className={`fixed left-0 top-16 h-[calc(100vh-4rem)] bg-white border-r border-gray-200 shadow-lg transition-all duration-300 ${isCollapsed ? "w-16" : "w-64"}`}
      style={{ zIndex: 40 }}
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

      {/* Navigation Items */}
      <div className="p-4 space-y-2">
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
    </div>
  )
}
