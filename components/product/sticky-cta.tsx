"use client"

import { useEffect, useState } from "react"
import { ShoppingCart } from "lucide-react"
import { cn } from "@/lib/utils"

interface StickyCtaProps {
  title: string
  price: number
  inStock: boolean
  sentinelId?: string
}

export function StickyMobileCta({
  title,
  price,
  inStock,
  sentinelId = "buy-box-sentinel",
}: StickyCtaProps) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const sentinel = document.getElementById(sentinelId)
    if (!sentinel) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Show when buy-box has scrolled fully out of view
        setShow(!entry.isIntersecting && entry.boundingClientRect.top < 0)
      },
      { threshold: 0 },
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [sentinelId])

  const onClick = () => {
    if (!inStock) return
    const liveEl = document.getElementById("ecatura-live")
    if (liveEl) {
      liveEl.textContent = ""
      requestAnimationFrame(() => {
        liveEl.textContent = `${title} aggiunto al carrello`
      })
    }
    const el = document.querySelector<HTMLElement>("[data-cart-count]")
    if (el) {
      const n = Number(el.textContent ?? "0") + 1
      el.textContent = String(n)
      el.classList.add("fly-to-cart")
      setTimeout(() => el.classList.remove("fly-to-cart"), 600)
    }
  }

  return (
    <div
      aria-hidden={!show}
      className={cn(
        "lg:hidden fixed inset-x-0 bottom-0 z-40 bg-background/95 backdrop-blur border-t border-border px-4 py-3 transition-transform duration-300",
        show ? "translate-y-0" : "translate-y-full pointer-events-none",
      )}
    >
      <div className="flex items-center gap-3">
        <div className="flex-shrink-0">
          <div className="text-mono-tag text-muted-foreground">Prezzo</div>
          <div className="font-display text-lg font-bold tabular-nums leading-none">
            €{price.toFixed(2)}
          </div>
        </div>
        <button
          type="button"
          onClick={onClick}
          disabled={!inStock}
          aria-label={inStock ? `Aggiungi al carrello: ${title}` : "Esaurito"}
          className={cn(
            "flex-1 inline-flex items-center justify-center gap-2 h-12 rounded-md font-bold transition-colors",
            inStock
              ? "bg-primary text-primary-foreground hover:bg-primary/90"
              : "bg-muted text-muted-foreground cursor-not-allowed",
          )}
        >
          <ShoppingCart className="h-4 w-4" aria-hidden="true" />
          {inStock ? "Aggiungi al carrello" : "Esaurito"}
        </button>
      </div>
    </div>
  )
}
