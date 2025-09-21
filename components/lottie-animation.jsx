"use client"

import { useEffect, useRef } from "react"

// Simple animated components without external dependencies
export function LoadingSpinner({ className = "w-8 h-8" }) {
  return (
    <div className={`${className} animate-spin`}>
      <svg className="w-full h-full text-purple-600" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    </div>
  )
}

export function SuccessCheckmark({ className = "w-8 h-8", onComplete }) {
  const ref = useRef(null)

  useEffect(() => {
    if (onComplete) {
      // Simulate animation completion after 1 second
      const timer = setTimeout(() => {
        onComplete()
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [onComplete])

  return (
    <div ref={ref} className={`${className} animate-bounce`}>
      <svg className="w-full h-full text-green-500" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <circle
          className="animate-pulse"
          cx="12"
          cy="12"
          r="10"
          fill="currentColor"
          fillOpacity="0.1"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          className="animate-pulse"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M9 12l2 2 4-4"
        />
      </svg>
    </div>
  )
}

export function PulseAnimation({ className = "w-4 h-4" }) {
  return <div className={`${className} animate-pulse bg-purple-600 rounded-full`} />
}

export function FloatingAnimation({ children, className = "" }) {
  return <div className={`animate-float ${className}`}>{children}</div>
}
