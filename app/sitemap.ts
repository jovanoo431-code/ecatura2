import type { MetadataRoute } from "next"

const BASE = "https://ecatura.it"

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: { p: string; priority: number }[] = [
    { p: "", priority: 1 },
    { p: "/shop", priority: 0.9 },
    { p: "/cerca-per-modello", priority: 0.8 },
    { p: "/brand", priority: 0.8 },
    { p: "/offerte", priority: 0.85 },
    { p: "/chi-siamo", priority: 0.7 },
    { p: "/contatti", priority: 0.7 },
    { p: "/richiedi-preventivo", priority: 0.85 },
    { p: "/spedizioni-resi", priority: 0.6 },
    { p: "/faq", priority: 0.7 },
    { p: "/blog", priority: 0.7 },
    { p: "/privacy", priority: 0.3 },
    { p: "/termini", priority: 0.3 },
    { p: "/cookie", priority: 0.3 },
  ]

  const categorie = [
    "batterie-caricabatterie",
    "componenti-elettrici",
    "componenti-meccaniche",
    "componenti-strutturali",
    "filtri",
    "joystick-scatole-di-controllo",
    "parti-del-motore",
    "parti-idrauliche",
    "parti-meccaniche",
    "ruote-pneumatici",
    "sicurezza-manutenzione",
    "trasmissioni",
  ]

  const brands = ["genie", "jlg", "haulotte", "manitou", "skyjack"]

  const articles = ["manutenzione-piattaforma-aerea"]

  const now = new Date()

  return [
    ...staticPages.map(({ p, priority }) => ({
      url: `${BASE}${p}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority,
    })),
    ...categorie.map((s) => ({
      url: `${BASE}/categoria/${s}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
    ...brands.map((b) => ({
      url: `${BASE}/brand/${b}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    ...articles.map((a) => ({
      url: `${BASE}/blog/${a}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ]
}
