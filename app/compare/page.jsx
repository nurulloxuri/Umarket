"use client"

import { useState } from "react"
import { ArrowLeft, MapPin, Star, Phone, Clock, Navigation, X, ShoppingCart, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import Image from "next/image"
import { products } from "@/data/products"
import { formatPrice } from "@/lib/utils"
import { useCart } from "@/components/cart-context"

function GoogleMapModal({ isOpen, onClose, store }) {
  if (!isOpen || !store) return null

  // Используем публичный embed без ключа
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(store.address)}&t=&z=16&ie=UTF8&iwloc=&output=embed`

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full h-[600px] relative animate-slide-down">
        <div className="flex items-center justify-between p-4 border-b">
          <div>
            <h2 className="text-xl font-bold text-gray-900">{store.name}</h2>
            <p className="text-gray-600 text-sm">{store.address}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-4 h-full flex items-center justify-center">
          <div className="w-full h-[400px] rounded-lg overflow-hidden shadow">
            <iframe
              src={mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Карта для ${store.name}`}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function PurchaseModal({ isOpen, onClose, product, store }) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const { addToCart } = useCart()

  const handlePurchase = async () => {
    setIsProcessing(true)
    // Simulate purchase processing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    addToCart({ ...product, price: store.price, store: store.name })
    setIsProcessing(false)
    setOrderPlaced(true)
  }

  if (!isOpen || !product || !store) return null

  const getDeliveryTime = () => {
    const distance = Number.parseFloat(store.distance)
    if (distance <= 1) return "30-45 минут"
    if (distance <= 2) return "45-60 минут"
    return "1-1.5 часа"
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 relative animate-slide-down">
        <button onClick={onClose} className="absolute right-4 top-4 text-gray-400 hover:text-gray-600">
          <X className="w-6 h-6" />
        </button>

        {!orderPlaced ? (
          <>
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingCart className="w-8 h-8 text-purple-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Подтвердите покупку</h2>
              <p className="text-gray-600">Товар будет добавлен в корзину</p>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 relative rounded-lg overflow-hidden bg-gray-100">
                  <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{product.name}</h3>
                  <p className="text-sm text-gray-600">{store.name}</p>
                </div>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-700">Цена:</span>
                <span className="font-semibold text-purple-600">{formatPrice(store.price)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Доставка:</span>
                <span className="text-green-600 font-semibold">Бесплатно</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t">
                <span className="text-gray-700">Время доставки:</span>
                <div className="flex items-center text-purple-600 font-semibold">
                  <Clock className="w-4 h-4 mr-1" />
                  {getDeliveryTime()}
                </div>
              </div>
            </div>

            <Button
              onClick={handlePurchase}
              disabled={isProcessing}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 text-lg"
            >
              {isProcessing ? "Добавление в корзину..." : "Добавить в корзину"}
            </Button>
          </>
        ) : (
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Товар добавлен!</h2>
            <p className="text-gray-600 mb-4">
              Товар добавлен в корзину. Доставка через <strong>{getDeliveryTime()}</strong>
            </p>
            <div className="flex space-x-3">
              <Button onClick={onClose} variant="outline" className="flex-1 bg-transparent">
                Продолжить покупки
              </Button>
              <Link href="/cart" className="flex-1">
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white">Перейти в корзину</Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function ComparePage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [showMapModal, setShowMapModal] = useState(false)
  const [selectedStore, setSelectedStore] = useState(null)
  const [showPurchaseModal, setShowPurchaseModal] = useState(false)
  const [purchaseData, setPurchaseData] = useState({ product: null, store: null })

  const stores = [
    {
      id: 1,
      name: "Супермаркет 'Макро'",
      address: "г. Ташкент, ул. Амира Темура, 15",
      phone: "+998 71 123-45-67",
      rating: 4.8,
      workingHours: "8:00 - 22:00",
      distance: "1.2 км",
      coordinates: { lat: 41.2995, lng: 69.2401 },
    },
    {
      id: 2,
      name: "Базар 'Чорсу'",
      address: "г. Ташкент, Чорсу базар, ряд 12",
      phone: "+998 71 234-56-78",
      rating: 4.5,
      workingHours: "6:00 - 20:00",
      distance: "2.1 км",
      coordinates: { lat: 41.3193, lng: 69.2684 },
    },
    {
      id: 3,
      name: "Супермаркет 'Корзинка'",
      address: "г. Ташкент, пр. Мустакиллик, 5",
      phone: "+998 71 345-67-89",
      rating: 4.7,
      workingHours: "9:00 - 23:00",
      distance: "0.8 км",
      coordinates: { lat: 41.2856, lng: 69.2034 },
    },
    {
      id: 4,
      name: "Пекарня 'Золотой колос'",
      address: "г. Ташкент, ул. Навои, 25",
      phone: "+998 71 456-78-90",
      rating: 4.6,
      workingHours: "7:00 - 21:00",
      distance: "1.5 км",
      coordinates: { lat: 41.3111, lng: 69.2797 },
    },
    {
      id: 5,
      name: "Магазин 'Красота'",
      address: "г. Ташкент, ул. Бабура, 8",
      phone: "+998 71 567-89-01",
      rating: 4.4,
      workingHours: "10:00 - 20:00",
      distance: "3.2 км",
      coordinates: { lat: 41.2646, lng: 69.2163 },
    },
    {
      id: 6,
      name: "Гипермаркет 'Samarqand Darvoza'",
      address: "г. Ташкент, ул. Самарканд Дарвоза, 12",
      phone: "+998 71 678-90-12",
      rating: 4.9,
      workingHours: "8:00 - 24:00",
      distance: "2.8 км",
      coordinates: { lat: 41.2858, lng: 69.2093 },
    },
  ]

  const filteredProducts = products.filter((product) => product.name.toLowerCase().includes(searchTerm.toLowerCase()))

  const getProductStores = (product) => {
    // Mock logic to assign stores to products based on category
    const categoryStores = {
      dairy: [stores[0], stores[1], stores[2], stores[5]],
      fruits: [stores[1], stores[2], stores[5]],
      bakery: [stores[3], stores[0], stores[5]],
      drinks: [stores[2], stores[0], stores[5]],
      beauty: [stores[4], stores[2], stores[5]],
      household: [stores[0], stores[2], stores[5]],
      meat: [stores[1], stores[0], stores[5]],
    }

    const productStores = categoryStores[product.category] || [stores[0], stores[5]]
    return productStores.map((store) => ({
      ...store,
      price: product.price + Math.floor(Math.random() * 20) - 10, // Random price variation
      inStock: Math.random() > 0.15, // 85% chance in stock
    }))
  }

  const handleShowRoute = (store) => {
    setSelectedStore(store)
    setShowMapModal(true)
  }

  const handlePurchase = (product, store) => {
    setPurchaseData({ product, store })
    setShowPurchaseModal(true)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
          <Link href="/">
            <Button
              variant="outline"
              size="sm"
              className="border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white bg-transparent"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              На главную
            </Button>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Сравнение цен в магазинах</h1>
        </div>

        {/* Search */}
        <div className="mb-8">
          <Input
            placeholder="Поиск товара для сравнения цен..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-md"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Products List */}
          <div>
            <h2 className="text-xl font-bold mb-4">Выберите товар</h2>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {filteredProducts.map((product, index) => (
                <Card
                  key={product.id + '-' + index}
                  className={`cursor-pointer transition-all ${selectedProduct?.id === product.id ? "border-purple-500 bg-purple-50" : "hover:border-purple-300"
                    }`}
                  onClick={() => setSelectedProduct(product)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 relative rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                        <Image
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{product.name}</h3>
                        <div className="flex items-center space-x-2 mt-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm text-gray-600">{product.rating}</span>
                          <span className="text-lg font-bold text-purple-600">{formatPrice(product.price)}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Store Comparison */}
          <div>
            {selectedProduct ? (
              <>
                <h2 className="text-xl font-bold mb-4">Где купить: {selectedProduct.name}</h2>
                <div className="space-y-4">
                  {getProductStores(selectedProduct).map((store) => (
                    <Card key={store.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">{store.name}</h3>
                            <div className="flex items-center space-x-1 mt-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm text-gray-600">{store.rating}</span>
                            </div>
                          </div>
                          <div className="text-right mt-2 sm:mt-0">
                            <div className="text-2xl font-bold text-purple-600">{formatPrice(store.price)}</div>
                            <div className={`text-sm ${store.inStock ? "text-green-600" : "text-red-600"}`}>
                              {store.inStock ? "В наличии" : "Нет в наличии"}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2 text-sm text-gray-600">
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-4 h-4 flex-shrink-0" />
                            <span>{store.address}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Phone className="w-4 h-4 flex-shrink-0" />
                            <span>{store.phone}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Clock className="w-4 h-4 flex-shrink-0" />
                            <span>{store.workingHours}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Navigation className="w-4 h-4 flex-shrink-0" />
                            <span>{store.distance} от вас</span>
                          </div>
                        </div>

                        <div className="flex space-x-2 mt-4">
                          <Button
                            onClick={() => handlePurchase(selectedProduct, store)}
                            className="flex-1 bg-purple-600 hover:bg-purple-700"
                            disabled={!store.inStock}
                          >
                            {store.inStock ? "Купить здесь" : "Нет в наличии"}
                          </Button>
                          <Button
                            onClick={() => handleShowRoute(store)}
                            variant="outline"
                            className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white bg-transparent"
                          >
                            Маршрут
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">Выберите товар для сравнения цен</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <GoogleMapModal isOpen={showMapModal} onClose={() => setShowMapModal(false)} store={selectedStore} />
      <PurchaseModal
        isOpen={showPurchaseModal}
        onClose={() => setShowPurchaseModal(false)}
        product={purchaseData.product}
        store={purchaseData.store}
      />
    </div>
  )
}
