"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { User, Mail, Lock, Phone, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/components/auth-context"

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    name: "",
  })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [animateError, setAnimateError] = useState(false)

  const { login, register, loginWithGoogle } = useAuth()
  const router = useRouter()

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    setError("")
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    // Basic validation
    if (
      !formData.email ||
      !formData.password ||
      (!isLogin && (!formData.name || !formData.phone || !formData.confirmPassword))
    ) {
      setError("Пожалуйста, заполните все поля.")
      setAnimateError(true)
      setTimeout(() => setAnimateError(false), 500)
      setLoading(false)
      return
    }

    if (!isLogin && formData.password !== formData.confirmPassword) {
      setError("Пароли не совпадают.")
      setAnimateError(true)
      setTimeout(() => setAnimateError(false), 500)
      setLoading(false)
      return
    }

    try {
      if (isLogin) {
        await login(formData.email, formData.password)
      } else {
        await register(formData.name, formData.email, formData.password, formData.phone)
      }
      router.push("/")
    } catch (err) {
      setError(err.message)
      setAnimateError(true)
      setTimeout(() => setAnimateError(false), 500)
    }

    setLoading(false)
  }

  const handleGoogleLogin = async () => {
    setLoading(true)
    try {
      await loginWithGoogle()
      router.push("/")
    } catch (err) {
      setError("Ошибка входа через Google")
      setAnimateError(true)
      setTimeout(() => setAnimateError(false), 500)
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4">
      {/* Fixed back link at the very top-left */}
      <div className="fixed top-4 left-4 z-50">
        <Link href="/" className="inline-flex items-center text-purple-600 hover:text-purple-700 bg-white/60 py-1 px-2 rounded-md backdrop-blur-sm">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Вернуться на главную
        </Link>
      </div>
      <div className="w-full max-w-md">
        <Card className="shadow-2xl border-0 bg-white rounded-2xl overflow-visible relative">
          <CardHeader
            className="text-center bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-2xl p-7 absolute left-1/2 -translate-x-1/2 -top-8 w-[90%] animate-slide-down z-10 shadow-lg"
            style={{ boxShadow: "0 8px 32px 0 rgba(80,80,200,0.10)" }}
          >
            <CardTitle className="text-3xl font-bold mb-1">{isLogin ? "Вход в аккаунт" : "Регистрация"}</CardTitle>
            <p className="text-purple-100 text-base">
              {isLogin ? "Добро пожаловать обратно!" : "Создайте новый аккаунт"}
            </p>
          </CardHeader>

          <CardContent className="p-8 pt-24">
            <div className="mb-6">
              <Button
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 py-3 flex items-center justify-center space-x-3"
                variant="outline"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span>{loading ? "Вход..." : "Войти через Google"}</span>
              </Button>
            </div>

            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">или</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className={`space-y-6 ${animateError ? "animate-shake" : ""}`}>
              {!isLogin && (
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    type="text"
                    name="name"
                    placeholder="Полное имя"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="pl-10"
                    required
                  />
                </div>
              )}

              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="email"
                  name="email"
                  placeholder="Email адрес"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="pl-10 animated-input"
                  required
                />
              </div>

              {!isLogin && (
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    type="tel"
                    name="phone"
                    placeholder="Номер телефона"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="pl-10"
                    required
                  />
                </div>
              )}

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="password"
                  name="password"
                  placeholder="Пароль"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="pl-10"
                  required
                />
              </div>

              {!isLogin && (
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    type="password"
                    name="confirmPassword"
                    placeholder="Подтвердите пароль"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="pl-10"
                    required
                  />
                </div>
              )}

              {error && <div className="text-red-600 text-center font-semibold animate-fade-in-fast">{error}</div>}

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 animated-btn"
              >
                {loading ? "Загрузка..." : isLogin ? "Войти" : "Зарегистрироваться"}
              </Button>
            </form>

            {isLogin && (
              <div className="text-center mt-4">
                <Button variant="link" className="text-purple-600 hover:text-purple-700">
                  Забыли пароль?
                </Button>
              </div>
            )}

            <div className="text-center mt-6 pt-6 border-t">
              <p className="text-gray-600">{isLogin ? "Нет аккаунта?" : "Уже есть аккаунт?"}</p>
              <Button
                variant="link"
                onClick={() => setIsLogin(!isLogin)}
                className="text-purple-600 hover:text-purple-700 font-semibold"
              >
                {isLogin ? "Зарегистрироваться" : "Войти"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
