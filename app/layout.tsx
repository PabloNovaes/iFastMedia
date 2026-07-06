import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'iFastMedia - Agenzia di Design Premiata',
  description:
    'Collabora con un\u2019agenzia di design premiata. Creiamo modelli di business di successo che riflettono autenticamente la tua visione unica.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="it" className={`${jakarta.variable} bg-background`}>
      <body className="font-sans antialiased">
        {/* Global noise texture */}
        <div className="pointer-events-none fixed inset-0 z-0 noise-overlay" aria-hidden="true" />
        <div className="relative z-10">{children}</div>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
