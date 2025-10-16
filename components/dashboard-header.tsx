"use client"

import { Search, UserPlus, Bell, Megaphone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

export function DashboardHeader() {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-3 mb-6 shadow-sm">
      <div className="flex items-center justify-between">
        {/* Search Bar */}
        <div className="flex-1 max-w-lg">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              type="search"
              placeholder="Search students, teachers, routes..."
              className="pl-10 pr-4 py-2.5 w-full border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-lg bg-gray-50 focus:bg-white transition-all duration-200"
            />
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {/* Create User Button */}
          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg flex items-center space-x-2 shadow-sm hover:shadow-md transition-all duration-200">
            <UserPlus className="h-4 w-4" />
            <span className="font-medium">Create User</span>
          </Button>

          {/* Announcement Icon */}
          <Button
            variant="ghost"
            size="sm"
            className="relative p-2.5 hover:bg-blue-50 rounded-lg transition-colors duration-200"
          >
            <Megaphone className="h-5 w-5 text-gray-600 hover:text-blue-600 transition-colors duration-200" />
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs font-semibold"
            >
              3
            </Badge>
          </Button>

          {/* Notification Icon */}
          <Button
            variant="ghost"
            size="sm"
            className="relative p-2.5 hover:bg-blue-50 rounded-lg transition-colors duration-200"
          >
            <Bell className="h-5 w-5 text-gray-600 hover:text-blue-600 transition-colors duration-200" />
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs font-semibold"
            >
              7
            </Badge>
          </Button>
        </div>
      </div>
    </header>
  )
}
