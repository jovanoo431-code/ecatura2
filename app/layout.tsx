import type { Metadata } from 'next'
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ScrollProgress } from '@/components/scroll-progress'
import { RevealOnScroll } from '@/components/reveal-on-scroll'
import { CookieBanner } from '@/components/cookie-banner'
import { SkipLink } from '@/components/skip-link'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://ecatura.it'),
  title: {
    default: 'Ricambi Piattaforme Aeree Originali e Compatibili | Ecatura',
    template: '%s | Ecatura',
  },
  description:
    'Oltre 15.000 ricambi per piattaforme aeree Genie, JLG, Haulotte, Manitou, Skyjack. Spedizione in 24/48h, supporto tecnico dedicato e prezzi competitivi per professionisti.',
  keywords: [
    'ricambi piattaforme aeree',
    'ricambi Genie',
    'ricambi JLG',
    'ricambi Haulotte',
    'ricambi Manitou',
    'ricambi Skyjack',
    'ricambi piattaforme elevatrici',
    'componenti idraulici piattaforme',
    'joystick piattaforme aeree',
    'batterie piattaforme aeree',
  ],
  authors: [{ name: 'Ecatura' }],
  creator: 'Ecatura',
  publisher: 'Group C.S. Noleggi s.r.l.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'it_IT',
    url: 'https://ecatura.it/',
    siteName: 'Ecatura',
    title: 'Ricambi Piattaforme Aeree Originali e Compatibili | Ecatura',
    description:
      'Oltre 15.000 ricambi disponibili per Genie, JLG, Haulotte e tutti i principali brand. Spedizione in 24/48h in tutta Italia.',
    images: [
      {
        url: '/hero-aerial-platform.jpg',
        width: 1200,
        height: 630,
        alt: 'Piattaforma aerea Ecatura',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ricambi Piattaforme Aeree | Ecatura',
    description:
      'Oltre 15.000 ricambi per piattaforme aeree. Spedizione in 24/48h.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="it-IT"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <SkipLink />
        <ScrollProgress />
        <RevealOnScroll />
        {children}
        {/* Live region for cart / search announcements */}
        <div
          id="ecatura-live"
          aria-live="polite"
          aria-atomic="true"
          className="sr-only"
        />
        <CookieBanner />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
