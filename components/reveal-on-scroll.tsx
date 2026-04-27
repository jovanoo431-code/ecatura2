"use client"

import { useEffect } from "react"

/**
 * Mounts a global IntersectionObserver that toggles `.is-visible`
 * on any element with class `reveal`, `reveal-left`, `reveal-right`, `reveal-scale`.
 * Children can opt-in by adding a `data-delay` (ms) attribute.
 */
export function RevealOnScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document
        .querySelectorAll<HTMLElement>(
          ".reveal, .reveal-left, .reveal-right, .reveal-scale",
        )
        .forEach((el) => el.classList.add("is-visible"))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement
            const delay = el.dataset.delay ? Number(el.dataset.delay) : 0
            window.setTimeout(() => el.classList.add("is-visible"), delay)
            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    )

    const elements = document.querySelectorAll<HTMLElement>(
      ".reveal, .reveal-left, .reveal-right, .reveal-scale",
    )
    elements.forEach((el) => observer.observe(el))

    // Also observe new nodes that get added later (route changes / lazy lists)
    const mutation = new MutationObserver((mutations) => {
      mutations.forEach((m) => {
        m.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return
          if (
            node.classList.contains("reveal") ||
            node.classList.contains("reveal-left") ||
            node.classList.contains("reveal-right") ||
            node.classList.contains("reveal-scale")
          ) {
            observer.observe(node)
          }
          node
            .querySelectorAll?.<HTMLElement>(
              ".reveal, .reveal-left, .reveal-right, .reveal-scale",
            )
            .forEach((child) => observer.observe(child))
        })
      })
    })
    mutation.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutation.disconnect()
    }
  }, [])

  return null
}
