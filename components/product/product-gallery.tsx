"use client"

import Image from "next/image"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface ProductGalleryProps {
  title: string
  images: string[]
  discount?: number
}

export function ProductGallery({ title, images, discount }: ProductGalleryProps) {
  const [active, setActive] = useState(0)

  return (
    <div className="grid grid-cols-12 gap-3">
      <div
        className="col-span-2 flex flex-col gap-3 order-2 lg:order-1"
        role="tablist"
        aria-label={`Galleria immagini per ${title}`}
      >
        {images.map((img, i) => {
          const selected = i === active
          return (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="product-main-image"
              aria-label={`Vista ${i + 1} di ${images.length}`}
              onClick={() => setActive(i)}
              className={cn(
                "relative aspect-square rounded-md overflow-hidden border-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                selected
                  ? "border-primary"
                  : "border-border hover:border-primary",
              )}
            >
              <Image
                src={img || "/placeholder.svg"}
                alt={`${title} — vista ${i + 1}`}
                fill
                className="object-cover"
                sizes="80px"
              />
            </button>
          )
        })}
      </div>

      <div className="col-span-10 order-1 lg:order-2">
        <div
          id="product-main-image"
          role="tabpanel"
          className="relative aspect-square rounded-xl overflow-hidden bg-muted border border-border bracket-corners"
        >
          <Image
            src={images[active] || "/placeholder.svg"}
            alt={`${title} — immagine principale`}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          {typeof discount === "number" && discount > 0 ? (
            <span className="absolute top-5 left-5 px-3 py-1.5 rounded-md bg-destructive text-destructive-foreground text-sm font-bold">
              -{discount}%
            </span>
          ) : null}
        </div>
      </div>
    </div>
  )
}
