import { StudentDashboardContent } from "@/components/student-dashboard-content"
import { StudentSidebar } from "@/components/student-sidebar"
import { StudentHeader } from "@/components/student-header"

export default function StudentDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <StudentHeader />
      <StudentSidebar />
      <div className="ml-64 mt-16">
        <StudentDashboardContent />
      </div>
    </div>
  )
}
