"use client"
import TextPressure from './TextPressure';

import React, { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Search, ShoppingCart, User, Star, MapPin, Menu, X, ChevronLeft, ChevronRight, LogOut } from "lucide-react"
import { products } from "@/data/products"
import { formatPrice } from "@/lib/utils"
import { useCart } from "@/components/cart-context"
import { useAuth } from "@/components/auth-context"

function SwiperCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      id: 1,
      title: "Добро пожаловать в U market",
      subtitle: "Премиум качество по доступным ценам",
      description: "Более 10,000 товаров с доставкой по всему городу",
      image: "/modern-grocery-store-interior.jpg",
      stats: [
        { number: "10,000+", label: "Товаров" },
        { number: "50,000+", label: "Довольных клиентов" },
        { number: "24/7", label: "Поддержка" },
      ],
    },
    {
      id: 2,
      title: "Свежие продукты каждый день",
      subtitle: "Прямо с фермы на ваш стол",
      description: "Только качественные и свежие продукты от проверенных поставщиков",
      image: "/fresh-fruits-and-vegetables-market.jpg",
      stats: [
        { number: "100+", label: "Поставщиков" },
        { number: "500+", label: "Свежих товаров" },
        { number: "1 час", label: "Доставка" },
      ],
    },
    {
      id: 3,
      title: "Лучшие цены в городе",
      subtitle: "Сравните и убедитесь сами",
      description: "Мы гарантируем самые выгодные цены на все категории товаров",
      image: "/shopping-cart-with-groceries-discount.jpg",
      stats: [
        { number: "30%", label: "Экономия" },
        { number: "6", label: "Магазинов" },
        { number: "0сум ", label: "Доставка" },
      ],
    },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <div className="relative overflow-hidden rounded-2xl shadow-2xl">
      {/* TextPressure удалён из слайдера — он теперь в header */}
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="w-full flex-shrink-0 bg-gradient-to-r from-purple-600 via-blue-600 to-purple-800 text-white px-2 py-6 md:px-4 md:py-16 relative min-h-[200px] md:min-h-[500px]"
          >
            <div className="absolute inset-0 opacity-20">
              <Image src={slide.image || "/placeholder.svg"} alt={slide.title} fill className="object-cover" />
            </div>
            <div className="relative z-10 text-center">
              <h1 className="text-lg md:text-5xl font-bold mb-2 md:mb-6 animate-fade-in">{slide.title}</h1>
              <h2 className="text-base md:text-2xl mb-1 md:mb-4 opacity-90 animate-slide-up">{slide.subtitle}</h2>
              <p className="text-xs md:text-xl mb-2 md:mb-8 opacity-80 animate-slide-up" style={{ animationDelay: "0.2s" }}>
                {slide.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-8 mt-2 md:mt-12">
                {slide.stats.map((stat, index) => (
                  <div
                    key={index}
                    className="text-center animate-fade-in"
                    style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                  >
                    <div className="text-4xl font-bold mb-2 text-yellow-300">{stat.number}</div>
                    <div className="text-lg opacity-90">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all hover:scale-110"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all hover:scale-110"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all hover:scale-125 ${index === currentSlide ? "bg-white" : "bg-white/50"}`}
          />
        ))}
      </div>
    </div>
  )
}

function UserProfileDropdown({ user, onLogout }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 text-white hover:bg-white/20 px-3 py-2 rounded-lg transition-all duration-300 hover:scale-105"
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-400 to-blue-400 flex items-center justify-center">
          <User className="w-4 h-4 text-white" />
        </div>
        <span className="hidden md:block font-medium">{user.name}</span>
      </button>

      {isOpen && (
        <div
          className="fixed md:absolute left-0 md:left-auto right-0 md:right-0 top-35 md:top-full bg-white rounded-t-xl md:rounded-xl shadow-xl border py-2 w-full md:min-w-[220px] md:max-w-[90vw] z-50 animate-slide-up"
        >
          <div className="px-4 py-3 border-b">
            <p className="font-medium text-gray-900">{user.name}</p>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>

          <button
            onClick={() => {
              setIsOpen(false)
              onLogout()
            }}
            className="w-full text-left px-4 py-3 flex items-center space-x-2 transition-colors"
          >
            <div className="logout-banner banner-appear w-full justify-start">
              <span className="arrow-left" aria-hidden="true" />
              <span>←</span>
              <span className="ml-2">Выйти из аккаунта</span>
            </div>
          </button>
        </div>
      )}
    </div>
  )
}

function BurgerMenu({ isOpen, setIsOpen }) {
  return (
    <div className="md:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-white bg-white/20 p-2 rounded-lg transition-colors"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-white shadow-lg border-t z-50 animate-slide-down">
          <div className="p-4 space-y-2">
            <Link href="/contacts" className="block py-2 px-4 text-black rounded-lg transition-colors">
              Контакты
            </Link>
            <Link href="/products" className="block py-2 px-4 text-black rounded-lg transition-colors">
              Все товары
            </Link>
            <Link href="/compare" className="block py-2 px-4 text-black rounded-lg transition-colors">
              Сравнить цены
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [categoriesOpen, setCategoriesOpen] = useState(false)
  const [burgerMenuOpen, setBurgerMenuOpen] = useState(false)
  const categoriesRef = useRef(null)
  const router = useRouter()

  // use global cart from CartProvider
  const { cart, addToCart } = useCart()
  const { user, logout } = useAuth()

  const categories = [
    { id: "all", name: "Все товары", icon: "🛍️" },
    { id: "fruits", name: "Овощи и фрукты", icon: "🍎" },
    { id: "dairy", name: "Молочные продукты", icon: "🥛" },
    { id: "bakery", name: "Хлебобулочные изделия", icon: "🍞" },
    { id: "drinks", name: "Напитки", icon: "🥤" },
    { id: "beauty", name: "Красота и здоровье", icon: "💄" },
    { id: "household", name: "Бытовая химия", icon: "🧽" },
    { id: "meat", name: "Месные продукты ", icon: "🥩" },
  ]

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const isSearching = searchTerm.length > 0

  const addProductToCart = (product) => {
    addToCart(product)
  }

  useEffect(() => {
    function onDocumentClick(e) {
      if (!categoriesRef.current) return
      if (!categoriesRef.current.contains(e.target) && categoriesOpen) {
        setCategoriesOpen(false)
      }
    }

    function onKeyDown(e) {
      if (e.key === 'Escape' && categoriesOpen) setCategoriesOpen(false)
    }

    document.addEventListener('mousedown', onDocumentClick)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onDocumentClick)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [categoriesOpen])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="gradient-primary text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-2 md:px-4 py-1 md:py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-1 md:gap-0">

            <Link href="/" className="inline-block" aria-label="U market — главная">
              <div className="pointer-events-auto">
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
              </div>
            </Link>
            <div className="w-full md:flex-1 max-w-2xl mx-0 md:mx-8 mt-1 md:mt-0">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Поиск среди 10,000+ товаров..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 py-2 md:py-3 bg-white text-gray-900 border-0 rounded-lg text-sm md:text-lg"
                />
                <Button
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-purple-600 hover:bg-purple-700"
                  size="sm"
                >
                  <Search className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="flex items-center space-x-2 md:space-x-4 justify-center w-full md:w-auto">
              {user ? (
                <UserProfileDropdown user={user} onLogout={logout} />
              ) : (
                <>
                  {/* Мобильная кнопка регистрации/входа */}
                  <Link href="/auth" className="md:hidden">
                    <Button variant="ghost" className="text-white hover:bg-white/20 animated-btn w-full flex items-center justify-center">
                      <User className="w-6 h-6 mr-2" />
                      Вход
                    </Button>
                  </Link>
                  {/* Десктопная кнопка регистрации/входа */}
                  <Link href="/auth" className="hidden md:block">
                    <Button variant="ghost" className="text-white hover:bg-white/20 animated-btn">
                      <User className="w-5 h-5 mr-2" />
                      Регистрация/Вход
                    </Button>
                  </Link>
                </>
              )}
              <Link href="/cart">
                <Button variant="ghost" className="relative text-white hover:bg-white/20 animated-btn flex items-center justify-center">
                  <ShoppingCart className="w-6 h-6 md:w-5 md:h-5 mr-2" />
                  <span className="hidden md:inline">Корзина</span> (
                  {cart.reduce((sum, item) => sum + (item.quantity || 0), 0)})
                </Button>
              </Link>
              <div className="md:hidden flex items-center gap-2">
                <BurgerMenu isOpen={burgerMenuOpen} setIsOpen={setBurgerMenuOpen} />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-2 md:px-4 py-2 md:py-3">
          <div className="flex flex-col md:flex-row items-center justify-between gap-2 md:gap-0">
            <div className="relative">
              <Button
                variant="ghost"
                onClick={() => setCategoriesOpen(!categoriesOpen)}
                className="text-gray-700 hover:bg-gray-100 flex items-center"
              >
                <Menu className="w-4 h-4 mr-2" />
                Категории
                {categoriesOpen && <X className="w-4 h-4 ml-2" />}
              </Button>

              {categoriesOpen && (
                <div
                  ref={categoriesRef}
                  className="absolute left-0 top-full mt-1 bg-white border rounded-lg shadow-lg p-2 z-40 w-screen max-w-xs md:max-w-max"
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-2 overflow-y-auto max-h-72 md:max-h-none">
                    {categories.map((category) => (
                      <Button
                        key={category.id}
                        variant={selectedCategory === category.id ? "default" : "ghost"}
                        onClick={() => {
                          setSelectedCategory(category.id)
                          setCategoriesOpen(false)
                          router.push(`/products?category=${encodeURIComponent(category.id)}`)
                        }}
                        className={`w-full md:w-auto text-base md:text-sm py-3 md:py-2 ${selectedCategory === category.id
                          ? "bg-purple-100 text-purple-700 hover:bg-purple-200"
                          : "text-gray-600 hover:bg-gray-100"
                          }`}
                        size="sm"
                      >
                        {category.name}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="hidden md:flex items-center space-x-4">
              <Link href="/contacts">
                <Button variant="ghost" className="text-gray-700 hover:bg-gray-100">
                  Контакты
                </Button>
              </Link>
              <Link href="/products">
                <Button variant="ghost" className="text-gray-700 hover:bg-gray-100">
                  Все товары
                </Button>
              </Link>
              <Link href="/compare">
                <Button className="bg-purple-600 text-white hover:bg-purple-700">Сравнить цены</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-1 md:px-4">
        {!isSearching ? (
          <>
            <div className="py-20">
              <SwiperCarousel />
            </div>

            {/* Popular Products Section */}
            <div className="pb-12">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 md:gap-6">
                {filteredProducts.slice(0, 10).map((product, index) => (
                  <Card
                    key={product.id + '-' + index}
                    className="group card-hover bg-card border-border stagger-item hover:shadow-xl transition-all duration-300"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardContent className="p-4">
                      <Link href={`/product/${product.id}`}>
                        <div className="aspect-square relative mb-3 overflow-hidden rounded-lg bg-muted flex-shrink-0 cursor-pointer">
                          <Image
                            src={product.image || "/placeholder.svg"}
                            alt={product.name}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                      </Link>
                      <div className="space-y-2">
                        <Link href={`/product/${product.id}`}>
                          <h3 className="font-medium text-card-foreground hover:text-primary transition-colors cursor-pointer line-clamp-2">
                            {product.name}
                          </h3>
                        </Link>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm text-muted-foreground">{product.rating}</span>
                          <span className="text-sm text-muted-foreground">({product.reviews})</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-lg font-bold text-card-foreground">{formatPrice(product.price)}</span>
                          {product.oldPrice && (
                            <span className="text-sm text-muted-foreground line-through">{formatPrice(product.oldPrice)}</span>
                          )}
                        </div>
                        <div className="flex items-center text-xs text-muted-foreground">
                          <MapPin className="w-3 h-3 mr-1" />
                          <span>{product.store}</span>
                        </div>
                        <div className="flex space-x-2 pt-2">
                          <Button
                            onClick={() => addProductToCart(product)}
                            className="flex-1 gradient-primary text-white animated-btn hover:scale-105"
                            size="sm"
                          >
                            В корзину
                          </Button>
                          <Link href={`/product/${product.id}`} className="flex-1">
                            <Button
                              variant="outline"
                              className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground animated-btn bg-transparent hover:scale-105"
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
            </div>

            <div className="pb-12">
              <Link href="/products?category=meat">
                <h2 className="text-3xl font-bold text-foreground mb-6 hover:text-primary transition-colors cursor-pointer">
                  <span className="mr-3">🥩</span>
                  Месные продукты
                </h2>
              </Link>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
                {products
                  .filter((p) => p.category === "meat")
                  .slice(0, 5)
                  .map((product, index) => (
                    <Card
                      key={product.id}
                      className="group card-hover bg-card border-border stagger-item hover:shadow-xl transition-all duration-300"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <CardContent className="p-4">
                        <Link href={`/product/${product.id}`}>
                          <div className="aspect-square relative mb-3 overflow-hidden rounded-lg bg-muted cursor-pointer">
                            <Image
                              src={product.image || "/placeholder.svg"}
                              alt={product.name}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          </div>
                        </Link>

                        <div className="space-y-2">
                          <Link href={`/product/${product.id}`}>
                            <h3 className="font-medium text-card-foreground hover:text-primary transition-colors cursor-pointer line-clamp-2">
                              {product.name}
                            </h3>
                          </Link>

                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm text-muted-foreground">{product.rating}</span>
                            <span className="text-sm text-muted-foreground">({product.reviews})</span>
                          </div>

                          <div className="flex items-center space-x-2">
                            <span className="text-lg font-bold text-card-foreground">{formatPrice(product.price)}</span>
                            {product.oldPrice && (
                              <span className="text-sm text-muted-foreground line-through">{formatPrice(product.oldPrice)}</span>
                            )}
                          </div>

                          <div className="flex items-center text-xs text-muted-foreground">
                            <MapPin className="w-3 h-3 mr-1" />
                            <span>{product.store}</span>
                          </div>

                          <div className="flex space-x-2 pt-2">
                            <Button
                              onClick={() => addProductToCart(product)}
                              className="flex-1 gradient-primary text-white animated-btn hover:scale-105"
                              size="sm"
                            >
                              В корзину
                            </Button>
                            <Link href={`/product/${product.id}`} className="flex-1">
                              <Button
                                variant="outline"
                                className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground animated-btn bg-transparent hover:scale-105"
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
            </div>

            <div className="pb-12">
              <Link href="/products?category=drinks">
                <h2 className="text-3xl font-bold text-foreground mb-6 hover:text-primary transition-colors cursor-pointer">
                  <span className="mr-3">🥤</span>
                  Напитки
                </h2>
              </Link>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
                {products
                  .filter((p) => p.category === "drinks")
                  .slice(0, 5)
                  .map((product, index) => (
                    <Card
                      key={product.id}
                      className="group card-hover bg-card border-border stagger-item hover:shadow-xl transition-all duration-300"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <CardContent className="p-4">
                        <Link href={`/product/${product.id}`}>
                          <div className="aspect-square relative mb-3 overflow-hidden rounded-lg bg-muted cursor-pointer">
                            <Image
                              src={product.image || "/placeholder.svg"}
                              alt={product.name}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          </div>
                        </Link>

                        <div className="space-y-2">
                          <Link href={`/product/${product.id}`}>
                            <h3 className="font-medium text-card-foreground hover:text-primary transition-colors cursor-pointer line-clamp-2">
                              {product.name}
                            </h3>
                          </Link>

                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm text-muted-foreground">{product.rating}</span>
                            <span className="text-sm text-muted-foreground">({product.reviews})</span>
                          </div>

                          <div className="flex items-center space-x-2">
                            <span className="text-lg font-bold text-card-foreground">{formatPrice(product.price)}</span>
                            {product.oldPrice && (
                              <span className="text-sm text-muted-foreground line-through">{formatPrice(product.oldPrice)}</span>
                            )}
                          </div>

                          <div className="flex items-center text-xs text-muted-foreground">
                            <MapPin className="w-3 h-3 mr-1" />
                            <span>{product.store}</span>
                          </div>

                          <div className="flex space-x-2 pt-2">
                            <Button
                              onClick={() => addProductToCart(product)}
                              className="flex-1 gradient-primary text-white animated-btn hover:scale-105"
                              size="sm"
                            >
                              В корзину
                            </Button>
                            <Link href={`/product/${product.id}`} className="flex-1">
                              <Button
                                variant="outline"
                                className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground animated-btn bg-transparent hover:scale-105"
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
            </div>

            <div className="pb-12">
              <Link href="/products?category=household">
                <h2 className="text-3xl font-bold text-foreground mb-6 hover:text-primary transition-colors cursor-pointer">
                  <span className="mr-3">🏠</span>
                  Бытовая техника
                </h2>
              </Link>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
                {products
                  .filter((p) => p.category === "household")
                  .slice(0, 5)
                  .map((product, index) => (
                    <Card
                      key={product.id}
                      className="group card-hover bg-card border-border stagger-item hover:shadow-xl transition-all duration-300"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <CardContent className="p-4">
                        <Link href={`/product/${product.id}`}>
                          <div className="aspect-square relative mb-3 overflow-hidden rounded-lg bg-muted cursor-pointer">
                            <Image
                              src={product.image || "/placeholder.svg"}
                              alt={product.name}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          </div>
                        </Link>

                        <div className="space-y-2">
                          <Link href={`/product/${product.id}`}>
                            <h3 className="font-medium text-card-foreground hover:text-primary transition-colors cursor-pointer line-clamp-2">
                              {product.name}
                            </h3>
                          </Link>

                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm text-muted-foreground">{product.rating}</span>
                            <span className="text-sm text-muted-foreground">({product.reviews})</span>
                          </div>

                          <div className="flex items-center space-x-2">
                            <span className="text-lg font-bold text-card-foreground">{formatPrice(product.price)}</span>
                            {product.oldPrice && (
                              <span className="text-sm text-muted-foreground line-through">{formatPrice(product.oldPrice)}</span>
                            )}
                          </div>

                          <div className="flex items-center text-xs text-muted-foreground">
                            <MapPin className="w-3 h-3 mr-1" />
                            <span>{product.store}</span>
                          </div>

                          <div className="flex space-x-2 pt-2">
                            <Button
                              onClick={() => addProductToCart(product)}
                              className="flex-1 gradient-primary text-white animated-btn hover:scale-105"
                              size="sm"
                            >
                              В корзину
                            </Button>
                            <Link href={`/product/${product.id}`} className="flex-1">
                              <Button
                                variant="outline"
                                className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground animated-btn bg-transparent hover:scale-105"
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
            </div>

            <div className="pb-12">
              <Link href="/products?category=fruits">
                <h2 className="text-3xl font-bold text-foreground mb-6 hover:text-primary transition-colors cursor-pointer">
                  <span className="mr-3">🍎</span>
                  Овощи и фрукты
                </h2>
              </Link>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
                {products
                  .filter((p) => p.category === "fruits")
                  .slice(0, 5)
                  .map((product, index) => (
                    <Card
                      key={product.id}
                      className="group card-hover bg-card border-border stagger-item hover:shadow-xl transition-all duration-300"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <CardContent className="p-4">
                        <Link href={`/product/${product.id}`}>
                          <div className="aspect-square relative mb-3 overflow-hidden rounded-lg bg-muted cursor-pointer">
                            <Image
                              src={product.image || "/placeholder.svg"}
                              alt={product.name}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          </div>
                        </Link>

                        <div className="space-y-2">
                          <Link href={`/product/${product.id}`}>
                            <h3 className="font-medium text-card-foreground hover:text-primary transition-colors cursor-pointer line-clamp-2">
                              {product.name}
                            </h3>
                          </Link>

                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm text-muted-foreground">{product.rating}</span>
                            <span className="text-sm text-muted-foreground">({product.reviews})</span>
                          </div>

                          <div className="flex items-center space-x-2">
                            <span className="text-lg font-bold text-card-foreground">{formatPrice(product.price)}</span>
                            {product.oldPrice && (
                              <span className="text-sm text-muted-foreground line-through">{formatPrice(product.oldPrice)}</span>
                            )}
                          </div>

                          <div className="flex items-center text-xs text-muted-foreground">
                            <MapPin className="w-3 h-3 mr-1" />
                            <span>{product.store}</span>
                          </div>

                          <div className="flex space-x-2 pt-2">
                            <Button
                              onClick={() => addProductToCart(product)}
                              className="flex-1 gradient-primary text-white animated-btn hover:scale-105"
                              size="sm"
                            >
                              В корзину
                            </Button>
                            <Link href={`/product/${product.id}`} className="flex-1">
                              <Button
                                variant="outline"
                                className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground animated-btn bg-transparent hover:scale-105"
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
            </div>

            <div className="pb-12">
              <Link href="/products?category=dairy">
                <h2 className="text-3xl font-bold text-foreground mb-6 hover:text-primary transition-colors cursor-pointer">
                  <span className="mr-3">🥛</span>
                  Молочные продукты
                </h2>
              </Link>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {products
                  .filter((p) => p.category === "dairy")
                  .slice(0, 5)
                  .map((product, index) => (
                    <Card
                      key={product.id}
                      className="group card-hover bg-card border-border stagger-item hover:shadow-xl transition-all duration-300"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <CardContent className="p-4">
                        <Link href={`/product/${product.id}`}>
                          <div className="aspect-square relative mb-3 overflow-hidden rounded-lg bg-muted cursor-pointer">
                            <Image
                              src={product.image || "/placeholder.svg"}
                              alt={product.name}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          </div>
                        </Link>

                        <div className="space-y-2">
                          <Link href={`/product/${product.id}`}>
                            <h3 className="font-medium text-card-foreground hover:text-primary transition-colors cursor-pointer line-clamp-2">
                              {product.name}
                            </h3>
                          </Link>

                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm text-muted-foreground">{product.rating}</span>
                            <span className="text-sm text-muted-foreground">({product.reviews})</span>
                          </div>

                          <div className="flex items-center space-x-2">
                            <span className="text-lg font-bold text-card-foreground">{formatPrice(product.price)}</span>
                            {product.oldPrice && (
                              <span className="text-sm text-muted-foreground line-through">{formatPrice(product.oldPrice)}</span>
                            )}
                          </div>

                          <div className="flex items-center text-xs text-muted-foreground">
                            <MapPin className="w-3 h-3 mr-1" />
                            <span>{product.store}</span>
                          </div>

                          <div className="flex space-x-2 pt-2">
                            <Button
                              onClick={() => addProductToCart(product)}
                              className="flex-1 gradient-primary text-white animated-btn hover:scale-105"
                              size="sm"
                            >
                              В корзину
                            </Button>
                            <Link href={`/product/${product.id}`} className="flex-1">
                              <Button
                                variant="outline"
                                className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground animated-btn bg-transparent hover:scale-105"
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
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between py-6 animate-fade-in">
              <h2 className="text-2xl font-bold text-foreground">Результаты поиска: "{searchTerm}"</h2>
              <span className="text-muted-foreground">Найдено товаров: {filteredProducts.length}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6 pb-12">
              {filteredProducts.map((product, index) => (
                <Card
                  key={product.id}
                  className="group card-hover bg-card border-border stagger-item hover:shadow-xl transition-all duration-300"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <CardContent className="p-4">
                    <Link href={`/product/${product.id}`}>
                      <div className="aspect-square relative mb-3 overflow-hidden rounded-lg bg-muted cursor-pointer">
                        <Image
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                    </Link>

                    <div className="space-y-2">
                      <Link href={`/product/${product.id}`}>
                        <h3 className="font-medium text-card-foreground hover:text-primary transition-colors cursor-pointer line-clamp-2">
                          {product.name}
                        </h3>
                      </Link>

                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm text-muted-foreground">{product.rating}</span>
                        <span className="text-sm text-muted-foreground">({product.reviews})</span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <span className="text-lg font-bold text-card-foreground">{formatPrice(product.price)}</span>
                        {product.oldPrice && (
                          <span className="text-sm text-muted-foreground line-through">{formatPrice(product.oldPrice)}</span>
                        )}
                      </div>

                      <div className="flex items-center text-xs text-muted-foreground">
                        <MapPin className="w-3 h-3 mr-1" />
                        <span>{product.store}</span>
                      </div>

                      <div className="flex space-x-2 pt-2">
                        <Button
                          onClick={() => addProductToCart(product)}
                          className="flex-1 gradient-primary text-white animated-btn hover:scale-105"
                          size="sm"
                        >
                          В корзину
                        </Button>
                        <Link href={`/product/${product.id}`} className="flex-1">
                          <Button
                            variant="outline"
                            className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground animated-btn bg-transparent hover:scale-105"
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

            {filteredProducts.length === 0 && (
              <div className="text-center py-12 animate-fade-in">
                <p className="text-muted-foreground text-lg">Товары не найдены</p>
                <p className="text-muted-foreground mt-2">
                  Попробуйте изменить поисковый запрос или выбрать другую категорию
                </p>
              </div>
            )}
          </>
        )
        }
      </main >
    </div >
  )
}
