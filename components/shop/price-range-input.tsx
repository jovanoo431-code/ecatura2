"use client"

import { useState } from "react"

export function PriceRangeInput() {
  const [min, setMin] = useState("")
  const [max, setMax] = useState("")

  const sanitize = (v: string) => {
    // strip leading minus / non-numeric except dot/comma
    const cleaned = v.replace(/[^\d.,]/g, "").replace(",", ".")
    if (cleaned === "") return ""
    const num = Number(cleaned)
    if (Number.isNaN(num) || num < 0) return "0"
    return cleaned
  }

  const blockMinusKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "-" || e.key === "e" || e.key === "+") e.preventDefault()
  }

  return (
    <div className="flex items-center gap-2">
      <input
        type="number"
        inputMode="decimal"
        min={0}
        step="0.01"
        value={min}
        onChange={(e) => setMin(sanitize(e.target.value))}
        onKeyDown={blockMinusKey}
        placeholder="Min €"
        aria-label="Prezzo minimo"
        className="w-full px-2 py-2 text-sm rounded-md border border-border bg-background outline-none focus:border-primary [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
      />
      <span className="text-muted-foreground">—</span>
      <input
        type="number"
        inputMode="decimal"
        min={0}
        step="0.01"
        value={max}
        onChange={(e) => setMax(sanitize(e.target.value))}
        onKeyDown={blockMinusKey}
        placeholder="Max €"
        aria-label="Prezzo massimo"
        className="w-full px-2 py-2 text-sm rounded-md border border-border bg-background outline-none focus:border-primary [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
      />
    </div>
  )
}
