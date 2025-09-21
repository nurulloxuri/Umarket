"use client"

import React, { useState } from "react"
import { ArrowLeft, ShoppingCart, Phone, Star, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import Image from "next/image"
import { products } from "@/data/products"
import { formatPrice } from "@/lib/utils"
import { useCart } from "@/components/cart-context"
import TextPressure from "@/components/TextPressure"

export default function ProductPage({ params }) {
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState("info")
  // Next.js: корректное получение id через React.use
  const { id } = React.use(params)
  const product = products.find((p) => p.id === Number.parseInt(id))

  // Функция добавления товара в корзину через useCart
  const { addToCart, updateQuantity, cart } = useCart()
  const handleAddToCart = () => {
    if (!product) return
    updateQuantity(product.id, quantity)
  }

  const storeLocations = [
    {
      id: 1,
      name: "Uzum Market",
      address: "Chilanzar 10-kv, Toshkent",
      distance: "1.0 км",
      phone: "+998 90 822 82 30",
      hours: "08:00 - 22:00",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Uzum+Market"
    },
    {
      id: 2,
      name: "M Market",
      address: "Mirzo-Ulugbek tumani, 19-kv, Toshkent",
      distance: "3.5 км",
      phone: "+998 93 707 00 00",
      hours: "09:00 - 21:00",
      mapLink: "https://www.google.com/maps/search/?api=1&query=M+Market"
    },
    {
      id: 3,
      name: "Fresh Market",
      address: "Yashnobod tumani, 3-kv, Toshkent",
      distance: "2.8 км",
      phone: "+998 99 878 88 88",
      hours: "07:30 - 23:00",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Fresh+Market"
    }
  ]


  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="p-8 text-center bg-white shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Товар не найден</h2>
          <Link href="/">
            <Button className="bg-purple-600 hover:bg-purple-700">Вернуться к покупкам</Button>
          </Link>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold">
              <TextPressure
                text="U-market"
                flex={true}
                alpha={false}
                stroke={false}
                width={true}
                weight={true}
                italic={true}
                textColor="#ffffff"
                strokeColor="#ff0000"
                minFontSize={24}
              />
            </Link>
            <div className="flex items-center space-x-4">
              <Link href="/cart">
                <Button variant="ghost" className="text-white hover:bg-white/20">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Корзина
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/">
            <Button variant="ghost" className="text-purple-600 hover:text-purple-800 hover:bg-purple-50">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Назад к каталогу
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Product Image */}
          <div className="aspect-square overflow-hidden rounded-lg bg-white shadow-lg">
            <div className="w-full h-full relative">
              <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                        }`}
                    />
                  ))}
                  <span className="text-gray-600 ml-2">({product.reviews} отзывов)</span>
                </div>
              </div>
              <div className="text-3xl font-bold text-purple-600 mb-6">{formatPrice(product.price, 'сум')}</div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Описание товара</h3>
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
            </div>

            {/* Seller Info */}
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Информация о продавце</h3>
                <div className="space-y-2">
                  <p className="text-gray-800 font-medium">{product.seller || "u market"}</p>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Phone className="w-4 h-4" />
                    <a href={`tel:${product.sellerPhone || "+7 (999) 123-45-67"}`} className="hover:underline">
                      {product.sellerPhone || "+7 (999) 123-45-67"}
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Purchase Options */}
            <div className="space-y-4">


              <div className="flex gap-4">
                <Button className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 text-lg">
                  <ShoppingCart className="w-5 h-5 mr-2" />В корзину
                </Button>

              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab("info")}
              className={`px-6 py-3 font-medium ${activeTab === "info"
                ? "text-purple-600 border-b-2 border-purple-600"
                : "text-gray-600 hover:text-gray-900"
                }`}
            >
              Информация о товаре
            </button>
            <button
              onClick={() => setActiveTab("stores")}
              className={`px-6 py-3 font-medium ${activeTab === "stores"
                ? "text-purple-600 border-b-2 border-purple-600"
                : "text-gray-600 hover:text-gray-900"
                }`}
            >
              Где купить
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === "info" && (
          <Card className="bg-white shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6 text-gray-900">Подробная информация</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Характеристики</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Высокое качество</li>
                    <li>• Сертифицированный продукт</li>
                    <li>• Быстрая доставка</li>
                    <li>• Гарантия качества</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Условия доставки</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Доставка по городу: 2-3 часа</li>
                    <li>• Бесплатная доставка </li>
                    <li>• Самовывоз из магазинов</li>
                    <li>• Оплата при получении</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === "stores" && (
          <div className="space-y-6">
            <Card className="bg-white shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-gray-900">Магазины с этим товаром</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {storeLocations.map((store) => (
                    <Card key={store.id} className="border border-gray-200 hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <h4 className="font-semibold text-gray-900">{store.name}</h4>
                          <Badge variant="secondary" className="bg-green-100 text-green-800">
                            В наличии
                          </Badge>
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-gray-600">
                            <MapPin className="w-4 h-4" />
                            <span className="text-sm">{store.address}</span>
                          </div>

                          <div className="flex items-center gap-2 text-gray-600">
                            <Clock className="w-4 h-4" />
                            <span className="text-sm">{store.hours}</span>
                          </div>

                          <div className="flex items-center gap-2 text-gray-600">
                            <Phone className="w-4 h-4" />
                            <a href={`tel:${store.phone}`} className="text-sm hover:underline">
                              {store.phone}
                            </a>
                          </div>

                          <div className="pt-2">
                            <span className="text-sm font-medium text-purple-600">Расстояние: {store.distance}</span>
                          </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white bg-transparent"
                            onClick={() => {
                              if (store.mapLink) {
                                window.open(store.mapLink, '_blank', 'noopener,noreferrer')
                              }
                            }}
                          >
                            Показать на карте
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
