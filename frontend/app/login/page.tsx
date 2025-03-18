"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import axios from "axios"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { Facebook, Github, Mail } from "lucide-react"

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm()

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  // Handle Register Form Submission
  const onSubmitRegister = async (data: any) => {
    setLoading(true)
    setMessage("")
    try {
      const response = await axios.post("http://localhost:5000/api/auth/register", data)
      setMessage("Registration successful! You can now log in.")
      reset()
    } catch (error) {
      setMessage("Error registering. Please try again.")
    }
    setLoading(false)
  }

  // Handle Login Form Submission
  const onSubmitLogin = async (data: any) => {
    setLoading(true)
    setMessage("")
    try {
      const response = await axios.post("http://localhost:5000/api/auth/login", data)
      setMessage("✅ Login successful! Redirecting...")
      localStorage.setItem("token", response.data.token) 
      // Redirect user to homepage
      window.location.href = "/"
    } catch (error) {
      setMessage("Invalid email or password. Please try again.")
    }
    setLoading(false)
  }

  return (
    <main className="container mx-auto px-4 py-12 flex justify-center">
      <div className="w-full max-w-md">
        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="register">Register</TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <div className="bg-white rounded-lg p-6">
              <h1 className="text-2xl font-bold text-[#0d263b] mb-6 text-center">Welcome Back</h1>

              {message && <p className="text-center mb-4 text-sm font-semibold text-gray-700">{message}</p>}

              <form className="space-y-4" onSubmit={handleSubmit(onSubmitLogin)}>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
                  <Input id="email" type="email" placeholder="name@example.com" {...register("email", { required: true })} />
                  {errors.email && <p className="text-red-500 text-xs">Email is required</p>}
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium mb-1">Password</label>
                  <Input id="password" type="password" {...register("password", { required: true })} />
                  {errors.password && <p className="text-red-500 text-xs">Password is required</p>}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="remember" />
                    <label htmlFor="remember" className="text-sm font-medium">Remember me</label>
                  </div>
                  <Link href="/forgot-password" className="text-sm text-[#0061e0] hover:underline">
                    Forgot password?
                  </Link>
                </div>

                <Button className="bg-[#0061e0] hover:bg-[#0061e0]/90 w-full" disabled={loading}>
                  {loading ? "Signing in..." : "Sign In"}
                </Button>
              </form>
            </div>
          </TabsContent>


          <TabsContent value="register">
            <div className="bg-white rounded-lg p-6">
              <h1 className="text-2xl font-bold text-[#0d263b] mb-6 text-center">Create an Account</h1>

              {message && <p className="text-center mb-4 text-sm font-semibold text-gray-700">{message}</p>}

              <form className="space-y-4" onSubmit={handleSubmit(onSubmitRegister)}>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium mb-1">First Name</label>
                    <Input id="firstName" {...register("firstName", { required: true })} placeholder="John" />
                    {errors.firstName && <p className="text-red-500 text-xs">First name is required</p>}
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium mb-1">Last Name</label>
                    <Input id="lastName" {...register("lastName", { required: true })} placeholder="Doe" />
                    {errors.lastName && <p className="text-red-500 text-xs">Last name is required</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
                  <Input id="email" type="email" {...register("email", { required: true })} placeholder="name@example.com" />
                  {errors.email && <p className="text-red-500 text-xs">Email is required</p>}
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium mb-1">Password</label>
                  <Input id="password" type="password" {...register("password", { required: true, minLength: 6 })} />
                  {errors.password && <p className="text-red-500 text-xs">Password must be at least 6 characters</p>}
                </div>

                <div className="flex items-start space-x-2">
                  <Checkbox id="terms" {...register("terms", { required: true })} />
                  <div className="grid gap-1.5 leading-none">
                    <label htmlFor="terms" className="text-sm font-medium">I agree to the terms and conditions</label>
                  </div>
                </div>

                <Button className="bg-[#0061e0] hover:bg-[#0061e0]/90 w-full" disabled={loading}>
                  {loading ? "Registering..." : "Create Account"}
                </Button>
              </form>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
