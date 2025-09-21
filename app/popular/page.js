"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import Image from "next/image"
import { products } from "@/data/products"
import { formatPrice } from "@/lib/utils"

export default function PopularPage() {
  const [filter, setFilter] = useState("all")

  const popular = useMemo(() => products.filter((p) => p.popular), [])

  const filtered = popular.filter((p) => {
    if (filter === "dairy") return p.category === "dairy"
    if (filter === "others") return p.category !== "dairy"
    return true
  })

  return (
    <div style={{ padding: 24 }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div>
          <Link href="/">🏠 Вернуться на главную</Link>
        </div>
        <h1>Популярные продукты</h1>
      </header>

      <div style={{ marginBottom: 12 }}>
        <button onClick={() => setFilter("all")} style={{ marginRight: 8 }}>Все</button>
        <button onClick={() => setFilter("dairy")} style={{ marginRight: 8 }}>Молоко и молочные</button>
        <button onClick={() => setFilter("others")} style={{ marginRight: 8 }}>Остальные</button>
      </div>

      <div>
        {filtered.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ddd", padding: 12, marginBottom: 8 }}>
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ width: 80, height: 80, background: "#f3f3f3" }}>
                {p.image ? <Image src={p.image} alt={p.name} width={80} height={80} /> : null}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600 }}>{p.name}</div>
                <div style={{ color: "#666" }}>{formatPrice(p.price)}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
