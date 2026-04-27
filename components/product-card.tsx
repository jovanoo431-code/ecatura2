"use client"

import Image from "next/image"
import Link from "next/link"
import { ShoppingCart, Truck } from "lucide-react"
import { cn } from "@/lib/utils"
import { CopyableSku } from "@/components/copyable-sku"
import { useState } from "react"

export type Stock = "in" | "low" | "out"

export type Product = {
  sku: string
  title: string
  brand: string
  image: string
  price: number
  oldPrice?: number
  discount?: number
  stock?: Stock
  href: string
}

function formatPrice(p: number) {
  return p.toLocaleString("it-IT", {
    style: "currency",
    currency: "EUR",
  })
}

const stockLabel: Record<Stock, string> = {
  in: "Disponibile",
  low: "Ultimi pezzi",
  out: "Esaurito",
}

const stockClass: Record<Stock, string> = {
  in: "stock-in",
  low: "stock-low",
  out: "stock-out",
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

export function ProductCard({
  product,
  priority,
  index = 0,
}: {
  product: Product
  priority?: boolean
  index?: number
}) {
  const [adding, setAdding] = useState(false)
  const stock = product.stock ?? "in"
  const outOfStock = stock === "out"

  const onAdd = () => {
    if (outOfStock) return
    setAdding(true)
    announce(`${product.title} aggiunto al carrello`)
    setTimeout(() => setAdding(false), 700)
    // bump counter badge
    if (typeof document !== "undefined") {
      const el = document.querySelector<HTMLElement>("[data-cart-count]")
      if (el) {
        const n = Number(el.textContent ?? "0") + 1
        el.textContent = String(n)
        el.classList.add("fly-to-cart")
        setTimeout(() => el.classList.remove("fly-to-cart"), 600)
      }
    }
  }

  return (
    <article
      className="reveal card-hover group relative bg-card border border-border rounded-lg overflow-hidden hover:border-primary hover:shadow-xl transition-all flex flex-col"
      data-delay={`${index * 90}`}
    >
      {/* Discount + corner notch accent */}
      {typeof product.discount === "number" && product.discount > 0 ? (
        <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-sm bg-destructive text-destructive-foreground text-[10px] font-bold uppercase tracking-wider">
          -{product.discount}%
        </span>
      ) : null}

      <Link
        href={product.href}
        className="relative aspect-square bg-muted overflow-hidden block"
        aria-label={`${product.title} — codice ${product.sku}`}
      >
        <Image
          src={product.image || "/placeholder.svg"}
          alt={`${product.title} — codice ${product.sku}`}
          fill
          priority={priority}
          className="object-contain p-6 group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </Link>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-eyebrow text-muted-foreground">{product.brand}</span>
          <span
            className={cn(
              "inline-flex items-center text-[11px] font-semibold uppercase tracking-wider",
              stockClass[stock],
            )}
            aria-label={stockLabel[stock]}
          >
            <span
              aria-hidden="true"
              className={cn("stock-dot", stock === "in" && "pulse-ring")}
            />
            {stockLabel[stock]}
          </span>
        </div>

        <Link href={product.href} className="block mt-2">
          <h3 className="font-semibold text-foreground leading-snug line-clamp-2 hover:text-primary transition-colors text-pretty">
            {product.title}
          </h3>
        </Link>

        <div className="mt-2">
          <CopyableSku sku={product.sku} />
        </div>

        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-price text-2xl text-foreground">{formatPrice(product.price)}</span>
          {typeof product.oldPrice === "number" ? (
            <span className="text-sm text-muted-foreground line-through tabular">
              {formatPrice(product.oldPrice)}
            </span>
          ) : null}
        </div>

        <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Truck className="h-3.5 w-3.5" aria-hidden="true" />
          Spedizione 24/48h
        </div>

        <button
          type="button"
          onClick={onAdd}
          disabled={outOfStock}
          aria-label={
            outOfStock
              ? "Prodotto esaurito"
              : `Aggiungi al carrello: ${product.title}`
          }
          className={cn(
            "mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-3 font-semibold text-sm rounded-md transition-colors",
            outOfStock
              ? "bg-muted text-muted-foreground cursor-not-allowed"
              : "bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground",
            adding && "fly-to-cart",
          )}
        >
          <ShoppingCart className="h-4 w-4" aria-hidden="true" />
          {outOfStock ? "Esaurito" : adding ? "Aggiunto" : "Aggiungi al carrello"}
        </button>
      </div>
    </article>
  )
}

/** Skeleton placeholder for the same card footprint */
export function ProductCardSkeleton() {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden flex flex-col">
      <div className="aspect-square skeleton" />
      <div className="p-5 flex flex-col gap-3">
        <div className="flex justify-between">
          <div className="skeleton h-3 w-16" />
          <div className="skeleton h-3 w-20" />
        </div>
        <div className="skeleton h-5 w-11/12" />
        <div className="skeleton h-5 w-3/4" />
        <div className="skeleton h-7 w-24 mt-2" />
        <div className="skeleton h-10 w-full mt-2" />
      </div>
    </div>
  )
}
