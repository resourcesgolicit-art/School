import { Search, Bell, Settings, LogOut, User, Grid3X3, BarChart3, Shield, Activity, Zap, Rocket } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"

export function AdminHeader() {
  return (
    <header
      className="fixed top-0 left-0 right-0 bg-[#203EE5] border-b border-[#203EE5]/20 h-16 shadow-lg"
      style={{ zIndex: 50 }}
    >
      <div className="flex items-center justify-between h-full px-6">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center shadow-xl border border-white/30 hover:scale-105 transition-all duration-300">
              <Shield className="w-6 h-6 text-white drop-shadow-lg" />
            </div>
          </div>
        </div>

        <div className="flex-1 max-w-2xl mx-8">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-[#203EE5] transition-all duration-300" />
            <Input
              placeholder="search students, staff, courses..."
              className="pl-12 pr-4 py-3 bg-white/95 backdrop-blur-sm border-white/30 text-gray-800 placeholder-gray-500 focus:bg-white focus:border-[#203EE5] focus:ring-4 focus:ring-[#203EE5]/20 transition-all duration-300 rounded-xl shadow-lg hover:shadow-xl"
            />
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <Button
            size="sm"
            className="bg-[#203EE5]/80 hover:bg-[#203EE5] text-white shadow-lg transition-all duration-300 hover:scale-105 border border-white/30 rounded-xl font-medium"
          >
            <Grid3X3 className="w-4 h-4 mr-2 text-white" />
            add widget
          </Button>

          <Button
            size="sm"
            className="bg-slate-700 hover:bg-slate-600 text-white shadow-lg transition-all duration-300 hover:scale-105 border border-white/30 rounded-xl p-3"
          >
            <Rocket className="w-4 h-4 text-white" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="relative text-white hover:bg-white/20 hover:scale-110 transition-all duration-300 rounded-xl p-3"
              >
                <Bell className="w-5 h-5 text-white" />
                <Badge className="absolute -top-1 -right-1 w-6 h-6 p-0 flex items-center justify-center bg-[#203EE5] text-white text-xs animate-bounce shadow-lg rounded-full border-2 border-white font-bold">
                  3
                </Badge>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 bg-white border-gray-200 shadow-2xl rounded-xl">
              <div className="p-4 border-b border-gray-100 bg-gray-50 rounded-t-xl">
                <h3 className="font-semibold text-gray-800 flex items-center">
                  <Activity className="w-5 h-5 mr-2 text-[#203EE5]" />
                  system notifications
                </h3>
              </div>
              <div className="p-2">
                <div className="space-y-2">
                  <div className="p-3 hover:bg-orange-50 rounded-xl border border-transparent hover:border-orange-200 text-slate-800 transition-all duration-300 cursor-pointer hover:scale-[1.02]">
                    <p className="text-sm font-medium text-orange-600 flex items-center">
                      <Zap className="w-4 h-4 mr-2" />
                      urgent: server maintenance
                    </p>
                    <p className="text-xs text-slate-600 mt-1">scheduled for tonight at 2:00 AM</p>
                  </div>
                  <div className="p-3 hover:bg-yellow-50 rounded-xl border border-transparent hover:border-yellow-200 text-slate-800 transition-all duration-300 cursor-pointer hover:scale-[1.02]">
                    <p className="text-sm font-medium text-yellow-600 flex items-center">
                      <Activity className="w-4 h-4 mr-2" />
                      new student registrations
                    </p>
                    <p className="text-xs text-slate-600 mt-1">15 pending approvals</p>
                  </div>
                  <div className="p-3 hover:bg-blue-50 rounded-xl border border-transparent hover:border-blue-200 text-slate-800 transition-all duration-300 cursor-pointer hover:scale-[1.02]">
                    <p className="text-sm font-medium text-[#203EE5] flex items-center">
                      <Settings className="w-4 h-4 mr-2" />
                      system update available
                    </p>
                    <p className="text-xs text-slate-600 mt-1">version 2.4.1 ready to install</p>
                  </div>
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center space-x-2 text-white hover:bg-white/20 hover:scale-105 transition-all duration-300 rounded-xl p-3"
              >
                <div className="w-9 h-9 bg-white/30 rounded-full flex items-center justify-center border border-white/30 shadow-lg">
                  <User className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm text-white font-medium drop-shadow-sm">admin</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-white border-gray-200 shadow-2xl rounded-xl">
              <DropdownMenuItem className="text-gray-700 hover:bg-gray-50 transition-all duration-300 rounded-lg m-1">
                <Settings className="w-4 h-4 mr-2" />
                account settings
              </DropdownMenuItem>
              <DropdownMenuItem className="text-gray-700 hover:bg-gray-50 transition-all duration-300 rounded-lg m-1">
                <BarChart3 className="w-4 h-4 mr-2" />
                analytics dashboard
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-gray-200 mx-2" />
              <DropdownMenuItem className="text-orange-600 hover:bg-orange-50 transition-all duration-300 rounded-lg m-1">
                <LogOut className="w-4 h-4 mr-2" />
                sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
