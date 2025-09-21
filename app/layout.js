import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"
import { CartProvider } from "@/components/cart-context"
import { AuthProvider } from "@/components/auth-context"
import { Suspense } from "react"
import Footer from "@/components/footer"

export const metadata = {
  title: "U market - Интернет-магазин",
  description: "Лучшие товары по доступным ценам с быстрой доставкой",
  // icons: {
  //   icon: "",
  // },
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className="sticky-footer-layout">
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>

        <Suspense fallback={<div>Loading...</div>}>
          <AuthProvider>
            <CartProvider>
              <div className="sticky-footer-content">{children}</div>
              <Footer />
            </CartProvider>
          </AuthProvider>
        </Suspense>
      </body>
    </html>
  )
}
