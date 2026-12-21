import LoginForm from "@/components/auth/LoginForm"

export default function LoginPage() {
  return (
    <main className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-4 py-12 relative overflow-hidden">
      
      {/* Background Decorative Glow */}
      <div className="absolute inset-0 z-0 flex justify-center items-center pointer-events-none">
        <div className="w-[400px] h-[400px] bg-primary/10 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Login Form Component */}
      <div className="z-10 w-full flex justify-center">
        <LoginForm />
      </div>
    </main>
  )
}