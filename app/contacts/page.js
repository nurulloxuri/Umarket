"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Phone, Mail, MapPin, Send, MessageCircle, Star, ThumbsUp, ThumbsDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import Link from "next/link"

export default function ContactsPage() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" })

  const [comments, setComments] = useState([
    {
      id: 1,
      name: "Алексей М.",
      date: "2024-01-15",
      rating: 5,
      message: "Отличный сервис! Быстро решили проблему с доставкой.",
      likes: 12,
      dislikes: 1,
    },
    {
      id: 2,
      name: "Мария К.",
      date: "2024-01-14",
      rating: 4,
      message: "Хорошая поддержка, но хотелось бы быстрее отвечали на звонки.",
      likes: 8,
      dislikes: 2,
    },
    {
      id: 3,
      name: "Дмитрий П.",
      date: "2024-01-13",
      rating: 3,
      message: "Проблема с возвратом товара решилась, но пришлось долго ждать.",
      likes: 5,
      dislikes: 3,
    },
    {
      id: 4,
      name: "Инна С.",
      date: "2024-01-12",
      rating: 5,
      message: "Очень удобный интерфейс приложения, заказы приходят вовремя.",
      likes: 20,
      dislikes: 0,
    },
    {
      id: 5,
      name: "Олег Т.",
      date: "2024-01-10",
      rating: 4,
      message: "Цены конкурентные, но иногда не хватает некоторых продуктов.",
      likes: 6,
      dislikes: 1,
    },
    {
      id: 6,
      name: "Наталья Р.",
      date: "2024-01-08",
      rating: 2,
      message: "Доставку задержали, оператор помог, но обидно было ждать.",
      likes: 2,
      dislikes: 4,
    },
  ])

  // persist comments
  useEffect(() => {
    try {
      const raw = localStorage.getItem("um_comments")
      if (raw) setComments(JSON.parse(raw))
    } catch (e) {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem("um_comments", JSON.stringify(comments))
    } catch (e) {}
  }, [comments])

  const [newComment, setNewComment] = useState({ name: "", rating: 5, message: "" })
  const [formSuccess, setFormSuccess] = useState("")
  const [formError, setFormError] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [commentSuccess, setCommentSuccess] = useState("")

  const handleChange = (e) => setFormData((p) => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setFormError("Пожалуйста, заполните все обязательные поля.")
      setTimeout(() => setFormError(""), 3500)
      return
    }
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setFormSuccess("Ваша жалоба успешно отправлена. Мы свяжемся с вами в ближайшее время.")
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" })
      setTimeout(() => setFormSuccess(""), 6000)
    }, 1200)
  }

  const handleCommentSubmit = (e) => {
    e.preventDefault()
    if (!newComment.name || !newComment.message) return
    const comment = {
      id: Date.now(),
      name: newComment.name,
      date: new Date().toISOString().split("T")[0],
      rating: newComment.rating,
      message: newComment.message,
      likes: 0,
      dislikes: 0,
    }
    setComments((p) => [comment, ...p])
    setNewComment({ name: "", rating: 5, message: "" })
    setCommentSuccess("Ваш отзыв добавлен!")
    setTimeout(() => setCommentSuccess(""), 3000)
  }

  const handleLike = (id) => setComments((p) => p.map((c) => (c.id === id ? { ...c, likes: (c.likes || 0) + 1 } : c)))
  const handleDislike = (id) => setComments((p) => p.map((c) => (c.id === id ? { ...c, dislikes: (c.dislikes || 0) + 1 } : c)))

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
          <Link href="/">
            <Button variant="outline" size="sm" className="border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white bg-transparent">
              <ArrowLeft className="w-4 h-4 mr-2" /> На главную
            </Button>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Контакты и жалобы</h1>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Left column: contact info + hours + map */}
          <div className="xl:col-span-1 space-y-6">
            <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
              <CardContent className="p-6 sm:p-8">
                <h2 className="text-xl sm:text-2xl font-bold text-purple-900 mb-6">Наши контакты</h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-purple-900">Телефон поддержки</p>
                      <p className="text-purple-700 text-sm sm:text-base">
                        <a href="tel:+998711234567" className="hover:underline">+998 71 123-45-67</a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-purple-900">Email</p>
                      <p className="text-purple-700 text-sm sm:text-base">
                        <a href="mailto:support@umarket.uz" className="hover:underline">support@umarket.uz</a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-purple-900">Адрес</p>
                      <p className="text-purple-700 text-sm sm:text-base">г. Ташкент, ул. Амира Темура, 15</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
              <CardContent className="p-6 sm:p-8">
                <h3 className="text-lg sm:text-xl font-bold text-blue-900 mb-4">Время работы</h3>
                <div className="space-y-2 text-blue-800">
                  <p className="text-sm sm:text-base"><span className="font-semibold">Пн-Пт:</span> 9:00 - 21:00</p>
                  <p className="text-sm sm:text-base"><span className="font-semibold">Сб-Вс:</span> 10:00 - 20:00</p>
                  <p className="text-xs sm:text-sm text-blue-600 mt-4">Служба поддержки работает круглосуточно</p>
                </div>
              </CardContent>
            </Card>

            <Card className="mt-4">
              <CardContent className="p-0 overflow-hidden">
                <iframe
                  title="Узел карты U market"
                  src="https://www.google.com/maps?q=41.2995,69.2401&z=15&output=embed"
                  width="100%"
                  height="220"
                  style={{ border: 0 }}
                  loading="lazy"
                />
              </CardContent>
            </Card>
          </div>

          {/* Right column: complaint form + comments */}
          <div className="xl:col-span-2 space-y-8">
            <Card className="shadow-lg">
              <CardContent className="p-6 sm:p-8">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Форма жалобы</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Имя *</label>
                      <Input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full" placeholder="Ваше имя" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                      <Input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full" placeholder="your@email.com" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Телефон</label>
                    <Input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full" placeholder="+998 90 123-45-67" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Тема жалобы *</label>
                    <Input type="text" name="subject" value={formData.subject} onChange={handleChange} required className="w-full" placeholder="Кратко опишите проблему" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Подробное описание *</label>
                    <Textarea name="message" value={formData.message} onChange={handleChange} required rows={6} className="w-full" placeholder="Подробно опишите вашу жалобу или проблему..." />
                  </div>

                  <Button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-3 text-lg" disabled={submitting}>
                    <Send className="w-5 h-5 mr-2" /> {submitting ? "Отправка..." : "Отправить жалобу"}
                  </Button>
                  {formError && <div className="text-red-600 mt-2">{formError}</div>}
                  {formSuccess && <div className="text-green-600 mt-2">{formSuccess}</div>}
                </form>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center">
                    <MessageCircle className="w-6 h-6 mr-2 text-purple-600" /> Отзывы и комментарии
                  </h2>
                  <div className="flex items-center space-x-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        const sample = {
                          id: Date.now(),
                          name: "Тестовый пользователь",
                          date: new Date().toISOString().split("T")[0],
                          rating: 5,
                          message: "Это примерный комментарий, добавленный для демонстрации интерфейса.",
                          likes: 0,
                          dislikes: 0,
                        }
                        setComments((p) => [sample, ...p])
                      }}
                      className="text-sm text-purple-700 hover:bg-purple-50"
                    >
                      Быстро добавить
                    </Button>
                  </div>
                </div>

                <form onSubmit={handleCommentSubmit} className="mb-8 p-4 bg-gray-50 rounded-lg">
                  <h3 className="text-lg font-semibold mb-4">Оставить отзыв</h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input placeholder="Ваше имя" value={newComment.name} onChange={(e) => setNewComment((p) => ({ ...p, name: e.target.value }))} required />
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Оценка</label>
                        <select value={newComment.rating} onChange={(e) => setNewComment((p) => ({ ...p, rating: Number.parseInt(e.target.value) }))} className="w-full p-2 border border-gray-300 rounded-md">
                          <option value={5}>5 звезд - Отлично</option>
                          <option value={4}>4 звезды - Хорошо</option>
                          <option value={3}>3 звезды - Нормально</option>
                          <option value={2}>2 звезды - Плохо</option>
                          <option value={1}>1 звезда - Ужасно</option>
                        </select>
                      </div>
                    </div>

                    <Textarea placeholder="Ваш отзыв..." value={newComment.message} onChange={(e) => setNewComment((p) => ({ ...p, message: e.target.value }))} rows={3} required />

                    <div className="flex items-center space-x-4">
                      <Button type="submit" className="bg-purple-600 hover:bg-purple-700">Добавить отзыв</Button>
                      {commentSuccess && <div className="text-green-600">{commentSuccess}</div>}
                    </div>
                  </div>
                </form>

                <div className="space-y-4">
                  {comments.map((comment) => (
                    <div
                      key={comment.id}
                      className="flex items-start gap-4 p-4 bg-white rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200 animate-fade-in"
                    >
                      <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-700 font-semibold shrink-0">
                        {comment.name.split(" ")[0]?.[0] || "U"}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <span className="font-semibold text-gray-900">{comment.name}</span>
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-4 h-4 ${i < comment.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
                              ))}
                            </div>
                          </div>
                          <span className="text-sm text-gray-500">{comment.date}</span>
                        </div>
                        <p className="text-gray-700 mb-3">{comment.message}</p>
                        <div className="flex items-center space-x-4 text-sm">
                          <button onClick={() => handleLike(comment.id)} className="flex items-center space-x-1 text-green-600 hover:text-green-700">
                            <ThumbsUp className="w-4 h-4" /> <span>{comment.likes}</span>
                          </button>
                          <button onClick={() => handleDislike(comment.id)} className="flex items-center space-x-1 text-red-600 hover:text-red-700">
                            <ThumbsDown className="w-4 h-4" /> <span>{comment.dislikes}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
