"use client"

import { useCart } from "@/components/cart-context"
import { useState } from "react"
import { ArrowLeft, Trash2, Plus, Minus, ShoppingBag, Clock, X, MapPin, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"
import { SuccessCheckmark, LoadingSpinner } from "@/components/lottie-animation"
import { formatPrice } from "@/lib/utils"

function OrderModal({ isOpen, onClose, cart, total }) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [animationComplete, setAnimationComplete] = useState(false)

  const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 0), 0)

  const getDeliveryTime = () => {
    if (totalItems <= 5) return "30-45 минут"
    if (totalItems <= 10) return "45-60 минут"
    if (totalItems <= 20) return "1-1.5 часа"
    return "1.5-2 часа"
  }

  const handlePlaceOrder = async () => {
    setIsProcessing(true)
    await new Promise((resolve) => setTimeout(resolve, 3000))
    setIsProcessing(false)
    setOrderPlaced(true)
    setAnimationComplete(false)
  }

  const handleAnimationComplete = () => {
    setAnimationComplete(true)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 relative animate-slide-down shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition-colors hover:scale-110"
        >
          <X className="w-6 h-6" />
        </button>

        {!orderPlaced ? (
          <>
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                {isProcessing ? (
                  <LoadingSpinner className="w-8 h-8" />
                ) : (
                  <ShoppingBag className="w-8 h-8 text-purple-600" />
                )}
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {isProcessing ? "Обрабатываем заказ..." : "Подтвердите заказ"}
              </h2>
              <p className="text-gray-600">
                {isProcessing ? "Пожалуйста, подождите" : "Проверьте детали вашего заказа"}
              </p>
            </div>

            <div className="space-y-4 mb-6 bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between">
                <span className="text-gray-700 flex items-center">
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Товаров:
                </span>
                <span className="font-semibold">{totalItems} шт.</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Сумма:</span>
                <span className="font-semibold">{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700 flex items-center">
                  <Truck className="w-4 h-4 mr-2" />
                  Доставка:
                </span>
                <span className="text-green-600 font-semibold">Бесплатно</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                <span className="text-gray-700 flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  Время доставки:
                </span>
                <div className="flex items-center text-purple-600 font-semibold">{getDeliveryTime()}</div>
              </div>
            </div>

            <Button
              onClick={handlePlaceOrder}
              disabled={isProcessing}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 text-lg font-semibold transition-all duration-300 hover:scale-105 disabled:hover:scale-100"
            >
              {isProcessing ? (
                <div className="flex items-center justify-center">
                  <LoadingSpinner className="w-5 h-5 mr-2" />
                  Обработка заказа...
                </div>
              ) : (
                "Подтвердить заказ"
              )}
            </Button>
          </>
        ) : (
          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-4 animate-scale-in">
              <SuccessCheckmark className="w-full h-full" onComplete={handleAnimationComplete} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2 animate-fade-in">Заказ оформлен!</h2>
            <p className="text-gray-600 mb-4 animate-fade-in">
              Ваш заказ будет доставлен через <strong className="text-purple-600">{getDeliveryTime()}</strong>
            </p>
            <div className="bg-green-50 p-3 rounded-lg mb-6 animate-fade-in">
              <p className="text-sm text-green-700">📧 Подтверждение отправлено на ваш email</p>
              <p className="text-sm text-green-700 mt-1">📱 SMS с трек-номером придет в течение 5 минут</p>
            </div>
            <div
              className={`transition-all duration-500 ${
                animationComplete ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <Button
                onClick={onClose}
                className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-3 animated-btn font-semibold"
              >
                Отлично! 🎉
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// добавляем функцию для понижения/вариации цен (детерминированно по id)
function getAdjustedPrice(item) {
  if (!item || typeof item.price !== "number") return 0
  const base = item.price

  // скидка ~25%
  const discountRate = 0.25

  // небольшая детерминированная вариация на основе id (от -5% до +5%)
  const idStr = String(item.id ?? item._id ?? item.name ?? "")
  let hash = 0
  for (let i = 0; i < idStr.length; i++) {
    hash = (hash * 31 + idStr.charCodeAt(i)) | 0
  }
  const variation = ((Math.abs(hash) % 11) - 5) / 100 // -0.05 .. +0.05

  const adjusted = base * (1 - discountRate + variation)
  return Math.round(adjusted * 100) / 100
}

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, clear } = useCart()
  const [showOrderModal, setShowOrderModal] = useState(false)

  // используем getAdjustedPrice для подсчёта итоговой суммы
  const total = cart.reduce((s, i) => s + getAdjustedPrice(i) * (i.quantity || 0), 0)
  const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 0), 0)

  const getDeliveryTime = () => {
    if (totalItems <= 5) return "30-45 минут"
    if (totalItems <= 10) return "45-60 минут"
    if (totalItems <= 20) return "1-1.5 часа"
    return "1.5-2 часа"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 via-blue-600 to-purple-800 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold hover:scale-105 transition-transform">
              U market
            </Link>
            <div className="flex items-center space-x-4">
              <ShoppingBag className="w-6 h-6" />
              <span className="text-lg font-semibold">Корзина ({totalItems})</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/">
            <Button
              variant="ghost"
              className="text-purple-600 hover:text-purple-800 hover:bg-purple-50 transition-all hover:scale-105"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Продолжить покупки
            </Button>
          </Link>
        </div>

        {!cart || cart.length === 0 ? (
          <div className="text-center py-20">
            <Card className="max-w-md mx-auto bg-white shadow-xl border-0">
              <CardContent className="p-12">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full flex items-center justify-center">
                  <ShoppingBag className="w-10 h-10 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Корзина пуста</h2>
                <p className="text-gray-600 mb-8">Добавьте товары из каталога, чтобы сделать заказ</p>
                <Link href="/">
                  <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-3 font-semibold transition-all hover:scale-105">
                    Перейти к покупкам
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-3xl font-bold text-gray-900 flex items-center">
                  <ShoppingBag className="w-8 h-8 mr-3 text-purple-600" />
                  Ваш заказ
                </h1>
                <Button
                  onClick={clear}
                  variant="outline"
                  className="text-red-600 border-red-300 hover:bg-red-50 bg-transparent transition-all hover:scale-105"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Очистить корзину
                </Button>
              </div>

              {cart.map((item, index) => (
                <Card
                  key={item.id}
                  className="bg-white shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300 hover:scale-[1.02] animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 relative rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          fill
                          className="object-cover hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg text-gray-900 hover:text-purple-600 transition-colors">
                          {item.name}
                        </h3>
                        <p className="text-purple-600 font-bold text-xl">{formatPrice(item.price)}</p>
                        <div className="flex items-center text-sm text-gray-500 mt-1">
                          <MapPin className="w-3 h-3 mr-1" />
                          <span>{item.store}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(item.id, Math.max(1, (item.quantity || 1) - 1))}
                          className="border-gray-300 text-gray-600 hover:bg-gray-50 hover:scale-110 transition-all"
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="font-semibold text-lg w-8 text-center text-gray-900 bg-gray-50 rounded px-2 py-1">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(item.id, (item.quantity || 0) + 1)}
                          className="border-gray-300 text-gray-600 hover:bg-gray-50 hover:scale-110 transition-all"
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50 transition-all hover:scale-110"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-8 bg-white shadow-xl border-0 overflow-hidden">
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-4">
                  <h3 className="text-xl font-bold text-white flex items-center">
                    <Clock className="w-5 h-5 mr-2" />
                    Итого к оплате
                  </h3>
                </div>
                <CardContent className="p-6">
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-gray-700">
                      <span className="flex items-center">
                        <ShoppingBag className="w-4 h-4 mr-2" />
                        Товары ({totalItems})
                      </span>
                      <span className="font-semibold">{formatPrice(total)}</span>
                    </div>
                    <div className="flex justify-between text-gray-700">
                      <span className="flex items-center">
                        <Truck className="w-4 h-4 mr-2" />
                        Доставка
                      </span>
                      <span className="text-green-600 font-medium">Бесплатно</span>
                    </div>
                    <hr className="my-4 border-gray-200" />
                    <div className="flex justify-between text-xl font-bold text-gray-900">
                      <span>К оплате</span>
                      <span className="text-purple-600">{formatPrice(total)}</span>
                    </div>

                    <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-lg mt-4 border border-purple-100">
                      <div className="flex items-center text-purple-700 mb-2">
                        <Clock className="w-4 h-4 mr-2" />
                        <span className="text-sm font-medium">
                          Время доставки: <strong>{getDeliveryTime()}</strong>
                        </span>
                      </div>
                      <div className="flex items-center text-purple-600 text-sm">
                        <MapPin className="w-3 h-3 mr-1" />
                        <span>Доставка по всему Ташкенту</span>
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={() => setShowOrderModal(true)}
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-3 text-lg transition-all hover:scale-105 shadow-lg"
                  >
                    Оформить заказ 🛒
                  </Button>

                  <div className="mt-4 text-center">
                    <p className="text-sm text-gray-500">🚚 Быстрая доставка по городу</p>
                    <p className="text-sm text-gray-500">💳 Оплата при получении</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>

      <OrderModal isOpen={showOrderModal} onClose={() => setShowOrderModal(false)} cart={cart} total={total} />
    </div>
  )
}
