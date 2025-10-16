"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const userRoles = [
  "Admin",
  "Principal",
  "Teacher",
  "Student",
  "Teacher-in-Charge",
  "HR Manager",
  "Transport Manager",
  "Finance",
]

export function SchoolLoginForm() {
  const [formData, setFormData] = useState({
    loginId: "",
    password: "",
    role: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.loginId.trim()) {
      newErrors.loginId = "Login ID is required"
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required"
    }

    if (!formData.role) {
      newErrors.role = "Please select a user role"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      alert(`Login successful! Welcome ${formData.role}: ${formData.loginId}`)
    }, 1000)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  return (
    <div className="w-full md:w-[90%] lg:max-w-2xl xl:max-w-3xl mx-auto px-4">
      <Card className="w-full shadow-xl border border-white/20 bg-white/90 backdrop-blur-md">
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#203EE5] via-purple-500 to-[#FF364A]"></div>

        <CardHeader className="space-y-2 pb-3 bg-gradient-to-br from-blue-50/50 via-purple-50/30 to-red-50/50 text-center">
          <div className="flex items-center justify-center mb-1">
            <div className="golicit-logo-circle w-12 h-12 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">S</span>
            </div>
          </div>

          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-[#203EE5] via-purple-600 to-[#FF364A] bg-clip-text text-transparent mb-1">
              Bright Future Academy
            </h1>
            <p className="text-xs text-gray-700 font-medium mb-2">Where Learning Comes Alive!</p>
          </div>

          <div className="border-t border-gray-200 pt-2">
            <h2 className="text-base font-bold bg-gradient-to-r from-[#203EE5] via-purple-600 to-[#FF364A] bg-clip-text text-transparent mb-1">
              Welcome Back!
            </h2>
            <p className="text-xs text-gray-600">Ready to start your learning journey?</p>
          </div>
        </CardHeader>

        <CardContent className="space-y-3 px-4 lg:px-6 xl:px-8 pb-4">
          <form onSubmit={handleSubmit} className="space-y-3">
            {/* User Role Selection */}
            <div className="space-y-1">
              <Label htmlFor="role" className="text-xs font-medium text-gray-700">
                User Role
              </Label>
              <Select value={formData.role} onValueChange={(value) => handleInputChange("role", value)}>
                <SelectTrigger
                  className={`w-full border border-blue-200 focus:border-[#203EE5] bg-blue-50/20 h-9 ${errors.role ? "border-red-400" : ""}`}
                >
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent>
                  {userRoles.map((role) => (
                    <SelectItem key={role} value={role}>
                      {role}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.role && <p className="text-xs text-destructive">{errors.role}</p>}
            </div>

            {/* Login ID */}
            <div className="space-y-1">
              <Label htmlFor="loginId" className="text-xs font-medium text-gray-700">
                Login ID
              </Label>
              <Input
                id="loginId"
                type="text"
                placeholder="Enter your login ID"
                value={formData.loginId}
                onChange={(e) => handleInputChange("loginId", e.target.value)}
                className={`w-full border border-red-200 focus:border-[#FF364A] bg-red-50/20 h-9 ${errors.loginId ? "border-red-400" : ""}`}
              />
              {errors.loginId && <p className="text-xs text-destructive">{errors.loginId}</p>}
            </div>

            {/* Password */}
            <div className="space-y-1">
              <Label htmlFor="password" className="text-xs font-medium text-gray-700">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  className={`w-full pr-10 border border-blue-200 focus:border-[#203EE5] bg-blue-50/20 h-9 ${errors.password ? "border-red-400" : ""}`}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-2 py-1 hover:bg-transparent text-[#203EE5]"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <span className="text-xs font-medium">{showPassword ? "Hide" : "Show"}</span>
                </Button>
              </div>
              {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
            </div>

            {/* Forgot Password Link */}
            <div className="text-right">
              <Button
                type="button"
                variant="link"
                className="text-xs text-[#203EE5] hover:text-[#FF364A] p-0 h-auto font-medium"
                onClick={() => alert("Password recovery feature coming soon!")}
              >
                Forgot Password?
              </Button>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full !bg-[#1a237e] hover:!bg-[#0d47a1] text-white font-bold py-2 px-4 rounded-xl shadow-lg transition-all duration-300"
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing In...
                </div>
              ) : (
                "Sign In & Start Learning!"
              )}
            </Button>
          </form>

          <div className="text-center pt-3 border-t border-gray-200 space-y-1">
            <p className="text-xs text-gray-600">Need help? Contact your system administrator</p>
            <div className="flex items-center justify-center gap-4 text-xs">
              <a
                href="/dashboard"
                className="text-[#203EE5] hover:text-[#FF364A] font-medium underline transition-colors"
              >
                View Admin Dashboard
              </a>
              <span className="text-gray-400">|</span>
              <a
                href="/student-dashboard"
                className="text-[#203EE5] hover:text-[#FF364A] font-medium underline transition-colors"
              >
                View Student Dashboard
              </a>
            </div>
            <div className="flex items-center justify-center gap-2 text-xs">
              <span className="text-gray-600">Powered by</span>
              <span className="font-bold bg-gradient-to-r from-[#203EE5] via-purple-600 to-[#FF364A] bg-clip-text text-transparent">
                Golicit
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
