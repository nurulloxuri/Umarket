"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Search, Star, MapPin, Grid, List } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { products } from "@/data/products"
import { formatPrice } from "@/lib/utils"
import TextPressure from "../TextPressure"
import UserProfileDropdown from "@/components/user-profile-dropdown"

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get('category') || 'all'
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)

  useEffect(() => {
    // update when query param changes (client-side navigation)
    const c = searchParams.get('category') || 'all'
    setSelectedCategory(c)
  }, [searchParams])
  const [sortBy, setSortBy] = useState("name")
  const [viewMode, setViewMode] = useState("grid")
  const [cart, setCart] = useState([])

  const categories = [
    { id: "all", name: "Все товары" },
    { id: "fruits", name: "Овощи и фрукты" },
    { id: "dairy", name: "Молочные продукты" },
    { id: "bakery", name: "Хлебобулочные изделия" },
    { id: "drinks", name: "Напитки" },
    { id: "beauty", name: "Красота и здоровье" },
    { id: "household", name: "Бытовая химия" },
    { id: "meat", name: "Месные продукты" },
  ]

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return Number.parseInt(a.price.replace(/,/g, "")) - Number.parseInt(b.price.replace(/,/g, ""))
      case "price-high":
        return Number.parseInt(b.price.replace(/,/g, "")) - Number.parseInt(a.price.replace(/,/g, ""))
      case "rating":
        return b.rating - a.rating
      default:
        return a.name.localeCompare(b.name)
    }
  })

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const user = null // Замените на вашу логику получения пользователя
  const logout = () => {
    // Ваша логика выхода
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-2 md:px-4 py-3 md:py-6">
          <div className="flex  md:flex-row items-center justify-between gap-2 md:gap-0">
            <Link href="/" className="text-xl md:text-2xl font-bold mb-2 md:mb-0">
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
                minFontSize={20}
              />
            </Link>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/" className="hover:text-purple-200">Главная</Link>
              <Link href="/cart" className="hover:text-purple-200">Корзина</Link>
              <Link href="/contacts" className="hover:text-purple-200">Контакты</Link>
            </nav>

            {/* User menu */}
            <div className="hidden md:block">
              {user ? (
                <UserProfileDropdown user={user} onLogout={logout} />
              ) : (
                <div className="flex space-x-4">
                  <Link href="/login">
                    <Button variant="outline" className="text-white border-white hover:bg-white hover:text-purple-600">
                      Вход
                    </Button>
                  </Link>
                  <Link href="/register">
                    <Button className="bg-white text-purple-600 hover:bg-purple-100">
                      Регистрация
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-2 md:px-4 py-4 md:py-8">
        <h1 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-8">Все товары</h1>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow-sm p-3 md:p-6 mb-4 md:mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Поиск товаров..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 py-2 text-sm md:text-base"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-2 py-2 text-sm md:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>

            {/* View Mode */}
            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Results count */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-2 md:mb-6 gap-2 md:gap-0">
          <p className="text-gray-600 text-sm md:text-base">
            Показано {sortedProducts.length} из {products.length} товаров
          </p>
        </div>

        {/* Products Grid/List */}
        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 md:gap-6"
              : "space-y-2 md:space-y-4"
          }
        >
          {sortedProducts.slice(0, 10).map((product, index) => (
            <Card
              key={product.id + '-' + index}
              className="group card-hover bg-card border-border stagger-item hover:shadow-xl transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-4">
                <Link href={`/product/${product.id}`}>
                  <div
                    className={`relative overflow-hidden rounded-lg bg-gray-100 cursor-pointer ${viewMode === "list" ? "w-16 h-16 md:w-24 md:h-24 flex-shrink-0" : "aspect-square mb-2 md:mb-3"
                      }`}
                  >
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </Link>

                <div className={`space-y-1 md:space-y-2 ${viewMode === "list" ? "flex-1" : ""}`}>
                  <Link href={`/product/${product.id}`}>
                    <h3 className="font-medium text-gray-900 hover:text-purple-600 transition-colors cursor-pointer line-clamp-2">
                      {product.name}
                    </h3>
                  </Link>

                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm text-gray-600">{product.rating}</span>
                    <span className="text-sm text-gray-400">({product.reviews})</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-gray-900">{formatPrice(product.price)}</span>
                    {product.oldPrice && (
                      <span className="text-sm text-gray-400 line-through">{formatPrice(product.oldPrice)}</span>
                    )}
                  </div>

                  <div className="flex items-center text-xs text-gray-500">
                    <MapPin className="w-3 h-3 mr-1" />
                    <span>{product.store}</span>
                  </div>

                  <div className={`flex space-x-1 md:space-x-2 pt-2 ${viewMode === "list" ? "ml-auto" : ""}`}>
                    <Button
                      onClick={() => addToCart(product)}
                      className="flex-1 bg-purple-600 hover:bg-purple-700 text-white text-xs md:text-sm py-1 md:py-2"
                      size="sm"
                    >
                      В корзину
                    </Button>
                    <Link href={`/product/${product.id}`} className="flex-1">
                      <Button
                        variant="outline"
                        className="w-full border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white bg-transparent text-xs md:text-sm py-1 md:py-2"
                        size="sm"
                      >
                        Купить
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {sortedProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">Товары не найдены</p>
            <p className="text-gray-500 mt-2">Попробуйте изменить поисковый запрос или выбрать другую категорию</p>
          </div>
        )}
      </div>
    </div>
  )
}
