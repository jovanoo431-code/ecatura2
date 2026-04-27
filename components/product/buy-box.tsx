"use client"

import { useState } from "react"
import { Heart, Minus, Plus, ShoppingCart } from "lucide-react"
import { cn } from "@/lib/utils"

interface BuyBoxProps {
  title: string
  price: number
  inStock: boolean
  /** id used by sticky CTA's IntersectionObserver */
  sentinelId?: string
}

function announce(message: string) {
  if (typeof document === "undefined") return
  const live = document.getElementById("ecatura-live")
  if (!live) return
  live.textContent = ""
  requestAnimationFrame(() => {
    live.textContent = message
  })
}

export function BuyBox({ title, price, inStock, sentinelId = "buy-box-sentinel" }: BuyBoxProps) {
  const [qty, setQty] = useState(1)
  const [adding, setAdding] = useState(false)
  const [favorited, setFavorited] = useState(false)

  const dec = () => setQty((q) => Math.max(1, q - 1))
  const inc = () => setQty((q) => Math.min(99, q + 1))

  const onAdd = () => {
    if (!inStock) return
    setAdding(true)
    announce(`${qty} × ${title} aggiunti al carrello`)
    if (typeof document !== "undefined") {
      const el = document.querySelector<HTMLElement>("[data-cart-count]")
      if (el) {
        const n = Number(el.textContent ?? "0") + qty
        el.textContent = String(n)
        el.classList.add("fly-to-cart")
        setTimeout(() => el.classList.remove("fly-to-cart"), 600)
      }
    }
    setTimeout(() => setAdding(false), 700)
  }

  return (
    <div className="space-y-3">
      <div id={sentinelId} aria-hidden="true" />

      <div className="flex flex-col sm:flex-row gap-3">
        <fieldset className="inline-flex items-stretch border border-border rounded-md overflow-hidden">
          <legend className="sr-only">Quantità</legend>
          <button
            type="button"
            onClick={dec}
            className="h-12 w-12 hover:bg-muted flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={qty <= 1}
            aria-label="Diminuisci quantità"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <label htmlFor="qty" className="sr-only">
            Quantità
          </label>
          <input
            id="qty"
            type="number"
            value={qty}
            onChange={(e) => {
              const v = Number(e.target.value)
              if (!Number.isFinite(v)) return
              setQty(Math.max(1, Math.min(99, v)))
            }}
            min={1}
            max={99}
            className="w-14 h-12 text-center font-bold tabular-nums bg-transparent outline-none focus:ring-2 focus:ring-primary/30"
          />
          <button
            type="button"
            onClick={inc}
            className="h-12 w-12 hover:bg-muted flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={qty >= 99}
            aria-label="Aumenta quantità"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </fieldset>

        <button
          type="button"
          onClick={onAdd}
          disabled={!inStock}
          aria-label={
            inStock
              ? `Aggiungi al carrello: ${title}`
              : "Prodotto esaurito"
          }
          className={cn(
            "flex-1 inline-flex items-center justify-center gap-2 h-12 rounded-md font-bold transition-colors",
            inStock
              ? "bg-primary text-primary-foreground hover:bg-primary/90"
              : "bg-muted text-muted-foreground cursor-not-allowed",
            adding && "fly-to-cart",
          )}
        >
          <ShoppingCart className="h-4 w-4" aria-hidden="true" />
          {!inStock
            ? "Esaurito — Avvisami"
            : adding
              ? "Aggiunto"
              : `Aggiungi · €${(price * qty).toFixed(2)}`}
        </button>

        <button
          type="button"
          onClick={() => setFavorited((f) => !f)}
          aria-label={favorited ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"}
          aria-pressed={favorited}
          className="h-12 w-12 rounded-md border border-border hover:border-primary hover:text-primary flex items-center justify-center transition-colors"
        >
          <Heart
            className={cn("h-5 w-5", favorited && "fill-primary text-primary")}
            aria-hidden="true"
          />
        </button>
      </div>

      <button
        type="button"
        disabled={!inStock}
        className="w-full inline-flex items-center justify-center gap-2 h-12 rounded-md border border-border text-foreground font-semibold hover:border-primary hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Compra ora — Checkout veloce
      </button>
    </div>
  )
}
