"use client"

import { usePathname } from "next/navigation"

/**
 * Returns true when the given href is the current path.
 * - exact: must match exactly (default for "/")
 * - prefix: matches if pathname starts with href + "/"
 */
export function useActivePath(href: string, mode: "exact" | "prefix" = "prefix"): boolean {
  const pathname = usePathname() ?? "/"
  if (href === "/") return pathname === "/"
  if (mode === "exact") return pathname === href
  return pathname === href || pathname.startsWith(href + "/")
}
