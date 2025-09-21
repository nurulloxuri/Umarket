"use client"

import { createContext, useContext, useEffect, useState } from "react"

const CartContext = createContext(null)

export function useCart() {
  return useContext(CartContext)
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])

  // load from localStorage once on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem("u_market_cart")
      if (raw) setCart(JSON.parse(raw))
    } catch (e) {
      console.warn("Failed to load cart", e)
    }
  }, [])

  // persist
  useEffect(() => {
    try {
      localStorage.setItem("u_market_cart", JSON.stringify(cart))
    } catch (e) {
      console.warn("Failed to save cart", e)
    }
  }, [cart])

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === product.id)
      if (existing) return prev.map((p) => (p.id === product.id ? { ...p, quantity: (p.quantity || 0) + 1 } : p))
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((p) => p.id !== productId))
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    setCart((prev) => prev.map((p) => (p.id === productId ? { ...p, quantity } : p)))
  }

  const clear = () => {
    if (window.confirm("Вы уверены, что хотите очистить корзину?")) {
      setCart([])
    }
  }

  const getTotalItems = () => {
    return cart.reduce((sum, item) => sum + (item.quantity || 0), 0)
  }

  const getTotalPrice = () => {
    return cart.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 0), 0)
  }

  const value = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clear,
    getTotalItems,
    getTotalPrice,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export default CartContext
