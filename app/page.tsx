import { SchoolLoginForm } from "@/components/school-login-form"

export default function LoginPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/vibrant-school-classroom-with-colorful-books--stud.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/30 via-orange-300/40 to-cyan-500/30"></div>
      </div>

      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-8 left-6 text-4xl animate-bounce"
          style={{
            animationDelay: "0s",
            animationDuration: "3s",
          }}
        >
          📚
        </div>
        <div
          className="absolute top-24 right-8 text-3xl animate-bounce"
          style={{
            animationDelay: "1s",
            animationDuration: "4s",
          }}
        >
          ✏️
        </div>
        <div
          className="absolute top-44 left-1/5 text-5xl animate-bounce"
          style={{
            animationDelay: "2s",
            animationDuration: "3.5s",
          }}
        >
          🎓
        </div>
        <div
          className="absolute bottom-28 left-8 text-3xl animate-bounce"
          style={{
            animationDelay: "0.5s",
            animationDuration: "4.5s",
          }}
        >
          📝
        </div>
        <div
          className="absolute bottom-16 right-1/6 text-3xl animate-bounce"
          style={{
            animationDelay: "2.5s",
            animationDuration: "4s",
          }}
        >
          📖
        </div>
        <div
          className="absolute top-72 left-12 text-5xl animate-bounce"
          style={{
            animationDelay: "3s",
            animationDuration: "3.5s",
          }}
        >
          🎒
        </div>
        <div
          className="absolute bottom-52 right-12 text-3xl animate-bounce"
          style={{
            animationDelay: "0.8s",
            animationDuration: "4.5s",
          }}
        >
          🖊️
        </div>
        <div
          className="absolute top-88 right-24 text-4xl animate-bounce"
          style={{
            animationDelay: "1.8s",
            animationDuration: "3s",
          }}
        >
          📐
        </div>
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <SchoolLoginForm />
      </div>
    </div>
  )
}
