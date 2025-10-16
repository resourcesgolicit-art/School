import type React from "react"
import { Navbar } from "@/components/navbar"
import { DashboardHeader } from "@/components/dashboard-header"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="lg:ml-56">
        <DashboardHeader />
        <div className="px-6">{children}</div>
      </main>
    </div>
  )
}
