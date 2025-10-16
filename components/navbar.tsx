"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  LayoutDashboard,
  Users,
  Settings,
  DollarSign,
  UserCheck,
  Bus,
  MessageSquare,
  Shield,
  Cog,
  Database,
  ChevronDown,
  User,
  Lock,
  LogOut,
  GraduationCap,
  Menu,
  X,
} from "lucide-react"

const navigationItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "User & Role Management",
    href: "/users",
    icon: Users,
  },
  {
    title: "Module Config",
    href: "/modules",
    icon: Settings,
  },
  {
    title: "Finance",
    href: "/finance",
    icon: DollarSign,
  },
  {
    title: "HR",
    href: "/hr",
    icon: UserCheck,
  },
  {
    title: "Transport",
    href: "/transport",
    icon: Bus,
  },
  {
    title: "Communication",
    href: "/communication",
    icon: MessageSquare,
  },
  {
    title: "Audit & Security Logs",
    href: "/audit",
    icon: Shield,
  },
  {
    title: "System Settings",
    href: "/settings",
    icon: Cog,
  },
  {
    title: "Backup & Restore",
    href: "/backup",
    icon: Database,
  },
]

export function Navbar() {
  const [activeItem, setActiveItem] = useState("Dashboard")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="bg-white/90 backdrop-blur-sm shadow-lg border-white/20 hover:bg-white/95 transition-all duration-300 hover:scale-105"
        >
          {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </Button>
      </div>

      {/* Sidebar - reduced width from w-64 to w-56 and compacted spacing */}
      <nav
        className={`fixed left-0 top-0 h-full w-56 bg-gradient-to-b from-slate-50 via-white to-slate-50 border-r border-slate-200/60 shadow-2xl backdrop-blur-sm transform transition-all duration-500 ease-out z-40 ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col h-full relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-transparent to-purple-50/20 pointer-events-none" />

          {/* School Logo and Name - reduced padding from p-6 to p-4 and made logo smaller */}
          <div className="flex items-center space-x-2 p-4 border-b border-slate-200/60 relative z-10 bg-white/50 backdrop-blur-sm">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover:rotate-3 ring-2 ring-blue-100">
              <GraduationCap className="w-5 h-5 text-white drop-shadow-lg" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-blue-700">Golicit Academy</h1>
              <p className="text-xs text-slate-500 font-medium">Management System</p>
            </div>
          </div>

          {/* Navigation Menu - reduced padding from py-6 to py-4 and compacted item spacing */}
          <div className="flex-1 overflow-y-auto py-4 relative z-10">
            <div className="space-y-1 px-3">
              {navigationItems.map((item, index) => (
                <button
                  key={item.title}
                  className={`group w-full flex items-center space-x-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 text-left relative overflow-hidden ${
                    activeItem === item.title
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-500/25 scale-105"
                      : "text-slate-700 hover:text-slate-900 hover:bg-white/80 hover:shadow-md hover:scale-102 backdrop-blur-sm"
                  }`}
                  onClick={() => {
                    setActiveItem(item.title)
                    setIsMobileMenuOpen(false)
                  }}
                  style={{
                    animationDelay: `${index * 50}ms`,
                  }}
                >
                  {activeItem !== item.title && (
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  )}

                  <div
                    className={`relative z-10 p-1.5 rounded-md transition-all duration-300 ${
                      activeItem === item.title
                        ? "bg-white/20 shadow-lg ring-1 ring-white/30"
                        : "group-hover:bg-gradient-to-br group-hover:from-blue-50 group-hover:to-purple-50 group-hover:shadow-md"
                    }`}
                  >
                    <item.icon
                      className={`w-4 h-4 flex-shrink-0 transition-all duration-300 group-hover:scale-110 ${
                        activeItem === item.title ? "drop-shadow-sm" : "group-hover:text-blue-600"
                      }`}
                    />
                  </div>
                  <span
                    className={`truncate relative z-10 transition-all duration-300 group-hover:translate-x-1 ${
                      activeItem === item.title ? "text-white font-semibold" : "text-slate-700"
                    }`}
                  >
                    {item.title}
                  </span>

                  {activeItem === item.title && (
                    <div className="absolute right-2 w-2 h-2 bg-white rounded-full shadow-sm animate-pulse" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Profile Section - reduced padding from p-4 to p-3 and made avatar smaller */}
          <div className="border-t border-slate-200/60 p-3 relative z-10 bg-white/30">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="w-full flex items-center space-x-2 hover:bg-white/60 p-3 rounded-lg">
                  <div className="relative">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src="/professional-headshot.png" alt="Profile" />
                      <AvatarFallback className="bg-blue-600 text-white font-semibold text-xs">JD</AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-sm font-semibold text-slate-900">John Doe</p>
                    <p className="text-xs text-slate-500 font-medium">Administrator</p>
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-white border-slate-200 shadow-lg">
                <DropdownMenuItem className="flex items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="flex items-center space-x-2">
                  <Lock className="w-4 h-4" />
                  <span>Change Password</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="flex items-center space-x-2 text-red-600">
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-30 transition-all duration-300"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  )
}
