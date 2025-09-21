"use client"

import { createContext, useContext, useEffect, useState } from "react"

const AuthContext = createContext(null)

export function useAuth() {
  return useContext(AuthContext)
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Load user from localStorage on mount
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("u_market_user")
      if (savedUser) {
        setUser(JSON.parse(savedUser))
      }
    } catch (e) {
      console.warn("Failed to load user", e)
    }
    setLoading(false)
  }, [])

  // Save user to localStorage when user changes
  useEffect(() => {
    if (user) {
      localStorage.setItem("u_market_user", JSON.stringify(user))
    } else {
      localStorage.removeItem("u_market_user")
    }
  }, [user])

  const login = async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password) {
          const nickname = email.split("@")[0]
          const userData = {
            id: Date.now(),
            email,
            name: nickname,
            nickname: nickname,
            avatar: `https://ui-avatars.com/api/?name=${nickname}&background=7c3aed&color=fff&size=128`,
            loginMethod: "email",
            joinDate: new Date().toISOString(),
            phone: "+998 90 123-45-67", // Default phone
          }
          setUser(userData)
          resolve(userData)
        } else {
          reject(new Error("Неверные данные для входа"))
        }
      }, 1000)
    })
  }

  const register = async (name, email, password, phone) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (name && email && password && phone) {
          const userData = {
            id: Date.now(),
            name,
            nickname: name, // Show nickname during registration
            email,
            phone,
            avatar: `https://ui-avatars.com/api/?name=${name}&background=7c3aed&color=fff&size=128`,
            loginMethod: "email",
            joinDate: new Date().toISOString(),
          }
          setUser(userData)
          resolve(userData)
        } else {
          reject(new Error("Заполните все поля"))
        }
      }, 1000)
    })
  }

  const loginWithGoogle = async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const userData = {
          id: Date.now(),
          name: "Google User",
          nickname: "GoogleUser",
          email: "user@gmail.com",
          avatar: "https://ui-avatars.com/api/?name=Google+User&background=4285f4&color=fff&size=128",
          loginMethod: "google",
          joinDate: new Date().toISOString(),
          phone: "+998 90 000-00-00",
        }
        setUser(userData)
        resolve(userData)
      }, 1500)
    })
  }

  const logout = () => {
    setUser(null)
  }

  const updateProfile = async (profileData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const updatedUser = { ...user, ...profileData }
        setUser(updatedUser)
        resolve(updatedUser)
      }, 500)
    })
  }

  const value = {
    user,
    loading,
    login,
    register,
    loginWithGoogle,
    logout,
    updateProfile,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthContext
