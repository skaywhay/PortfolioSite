import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { LanguageProvider } from '@/context/LanguageContext'
import { siteUrl, withBasePath } from '@/lib/utils'

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'SkyWhy — Fullstack Developer',
  description:
    'Websites, web apps, and automation scripts built with TypeScript, React, Next.js, Node.js, and Python.',
  keywords: [
    'Fullstack Developer',
    'Web Development',
    'React',
    'Next.js',
    'TypeScript',
    'Node.js',
    'PostgreSQL',
    'Python',
    'FastAPI',
    'Scripts',
    'Portfolio',
  ],
  authors: [{ name: 'SkyWhy' }],
  creator: 'SkyWhy',
  publisher: 'SkyWhy',
  robots: 'index, follow',
  referrer: 'strict-origin-when-cross-origin',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    title: 'SkyWhy — Fullstack Developer',
    description:
      'Websites, web apps, and automation scripts built with TypeScript, React, Next.js, Node.js, and Python.',
    siteName: 'SkyWhy',
  },
  twitter: {
    card: 'summary',
    title: 'SkyWhy — Fullstack Developer',
    description:
      'Websites, web apps, and automation scripts built with TypeScript, React, Next.js, Node.js, and Python.',
  },
  icons: {
    icon: withBasePath('/favicon.svg'),
    shortcut: withBasePath('/favicon.svg'),
    apple: withBasePath('/favicon.svg'),
  },
  manifest: withBasePath('/site.webmanifest'),
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#131311',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

const productionCsp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  'upgrade-insecure-requests',
].join('; ')

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        {process.env.NODE_ENV === 'production' && (
          <meta httpEquiv="Content-Security-Policy" content={productionCsp} />
        )}
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-md focus:bg-primary focus:text-primary-foreground focus:shadow-lg"
        >
          Skip to main content
        </a>
        <LanguageProvider>
          <Header />
          <main id="main-content" className="min-h-[calc(100vh-8rem)]">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  )
}
