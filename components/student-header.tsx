import { Search, Bell, Activity, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"

export function StudentHeader() {
  return (
    <header
      className="fixed top-0 left-64 right-0 bg-white border-b border-gray-200 h-16 shadow-lg transition-all duration-300"
      style={{ zIndex: 40 }} // reduced z-index from 50 to 40 to ensure sidebar (z-index 60) appears above header
    >
      <div className="flex items-center justify-between h-full px-6">
        <div className="flex-1 max-w-md">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 group-focus-within:text-[#203EE5] transition-all duration-300" />
            <Input
              placeholder="search..."
              className="pl-10 pr-4 py-2 bg-gray-50 backdrop-blur-sm border-gray-200 text-gray-800 placeholder-gray-500 focus:bg-white focus:border-[#203EE5] focus:ring-2 focus:ring-[#203EE5]/20 transition-all duration-300 rounded-xl shadow-sm hover:shadow-md text-sm"
            />
          </div>
        </div>

        <div className="flex items-center space-x-3 ml-6">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="relative text-gray-700 hover:bg-gray-100 hover:scale-110 transition-all duration-300 rounded-xl p-3"
              >
                <Bell className="w-5 h-5 text-gray-700" />
                <Badge className="absolute -top-1 -right-1 w-6 h-6 p-0 flex items-center justify-center bg-[#FF364A] text-white text-xs animate-bounce shadow-lg rounded-full border-2 border-white font-bold">
                  5
                </Badge>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 bg-white border-gray-200 shadow-2xl rounded-xl">
              <div className="p-4 border-b border-gray-100 bg-gray-50 rounded-t-xl">
                <h3 className="font-semibold text-gray-800 flex items-center">
                  <Activity className="w-5 h-5 mr-2 text-[#203EE5]" />
                  notifications
                </h3>
              </div>
              <div className="p-2">
                <div className="space-y-2">
                  <div className="p-3 hover:bg-orange-50 rounded-xl border border-transparent hover:border-orange-200 text-slate-800 transition-all duration-300 cursor-pointer hover:scale-[1.02]">
                    <p className="text-sm font-medium text-orange-600 flex items-center">
                      <Zap className="w-4 h-4 mr-2" />
                      assignment due tomorrow
                    </p>
                    <p className="text-xs text-slate-600 mt-1">Mathematics - Calculus Problem Set</p>
                  </div>
                  <div className="p-3 hover:bg-yellow-50 rounded-xl border border-transparent hover:border-yellow-200 text-slate-800 transition-all duration-300 cursor-pointer hover:scale-[1.02]">
                    <p className="text-sm font-medium text-yellow-600 flex items-center">
                      <Activity className="w-4 h-4 mr-2" />
                      new grade posted
                    </p>
                    <p className="text-xs text-slate-600 mt-1">Physics - Lab Report: A</p>
                  </div>
                  <div className="p-3 hover:bg-blue-50 rounded-xl border border-transparent hover:border-blue-200 text-slate-800 transition-all duration-300 cursor-pointer hover:scale-[1.02]">
                    <p className="text-sm font-medium text-[#203EE5] flex items-center">
                      <Bell className="w-4 h-4 mr-2" />
                      exam schedule updated
                    </p>
                    <p className="text-xs text-slate-600 mt-1">Check your exam timetable</p>
                  </div>
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
