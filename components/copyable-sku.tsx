"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { cn } from "@/lib/utils"

type Props = {
  sku: string
  className?: string
  /** Visual size — `sm` for cards, `md` for product detail */
  size?: "sm" | "md"
}

function announce(message: string) {
  if (typeof document === "undefined") return
  const live = document.getElementById("ecatura-live")
  if (!live) return
  live.textContent = ""
  // tick to ensure SR re-reads
  requestAnimationFrame(() => {
    live.textContent = message
  })
}

export function CopyableSku({ sku, className, size = "sm" }: Props) {
  const [copied, setCopied] = useState(false)

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(sku)
      setCopied(true)
      announce(`Codice ${sku} copiato negli appunti`)
      setTimeout(() => setCopied(false), 1400)
    } catch {
      /* clipboard not available */
    }
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={`Copia il codice ricambio ${sku}`}
      className={cn(
        "group inline-flex items-center gap-1.5 rounded-sm bg-surface-3 hover:bg-surface-4 border border-border px-2 py-1 text-sku text-foreground transition-colors",
        size === "md" && "px-3 py-1.5 text-sm",
        copied && "copy-flash",
        className,
      )}
    >
      <span className="text-muted-foreground tracking-wider mr-0.5">COD</span>
      <span aria-hidden="true" className="text-border">/</span>
      <span className="font-medium">{sku}</span>
      {copied ? (
        <Check className="h-3.5 w-3.5 text-success ml-1" aria-hidden="true" />
      ) : (
        <Copy
          className="h-3.5 w-3.5 text-muted-foreground/60 ml-1 group-hover:text-foreground transition-colors"
          aria-hidden="true"
        />
      )}
    </button>
  )
}
