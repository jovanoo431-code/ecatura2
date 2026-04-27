"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { X, Cookie } from "lucide-react"

const STORAGE_KEY = "ecatura_cookie_consent_v1"

export function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      const v = window.localStorage.getItem(STORAGE_KEY)
      if (!v) setVisible(true)
    } catch {
      setVisible(true)
    }
  }, [])

  const persist = (value: "all" | "essential" | "rejected") => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ value, ts: Date.now() }),
      )
    } catch {}
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-label="Preferenze cookie"
      className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 z-[60] max-w-md rounded-lg border border-border bg-background shadow-2xl p-5 animate-in slide-in-from-bottom-4 fade-in duration-500"
    >
      <div className="flex items-start gap-3">
        <div className="shrink-0 h-9 w-9 rounded-md bg-primary text-primary-foreground flex items-center justify-center">
          <Cookie className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <div className="font-display font-bold text-foreground flex items-center gap-2">
            Rispettiamo la tua privacy
            <span className="brand-dot" aria-hidden="true" />
          </div>
          <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
            Utilizziamo cookie tecnici essenziali e, previo consenso, cookie analitici
            e di marketing per migliorare la tua esperienza. Vedi la nostra{" "}
            <Link href="/cookie" className="underline text-foreground hover:text-primary">
              Cookie Policy
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => persist("all")}
              className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              Accetta tutti
            </button>
            <button
              type="button"
              onClick={() => persist("essential")}
              className="px-4 py-2 rounded-md bg-muted text-foreground text-sm font-semibold hover:bg-muted/70 transition-colors"
            >
              Solo essenziali
            </button>
            <button
              type="button"
              onClick={() => persist("rejected")}
              className="px-4 py-2 rounded-md text-muted-foreground text-sm hover:text-foreground transition-colors"
            >
              Rifiuta
            </button>
          </div>
        </div>
        <button
          type="button"
          aria-label="Chiudi banner cookie"
          onClick={() => persist("rejected")}
          className="shrink-0 -mr-1 -mt-1 p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
