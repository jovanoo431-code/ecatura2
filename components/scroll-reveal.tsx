"use client"

import { useEffect } from "react"

/**
 * Mounts a single IntersectionObserver that watches every element with
 * `data-reveal` and toggles `data-reveal="visible"` when in viewport.
 * Use anywhere: <div data-reveal data-reveal-delay="2">...</div>
 */
export function ScrollRevealProvider() {
  useEffect(() => {
    if (typeof window === "undefined") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        el.setAttribute("data-reveal", "visible")
      })
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            ;(entry.target as HTMLElement).setAttribute("data-reveal", "visible")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    )

    const refresh = () => {
      document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-reveal="visible"])').forEach((el) => {
        observer.observe(el)
      })
    }

    refresh()

    // Re-scan when the DOM changes (route change, dynamic content)
    const mo = new MutationObserver(() => refresh())
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mo.disconnect()
    }
  }, [])

  return null
}
