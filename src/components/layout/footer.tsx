'use client'

import Link from 'next/link'
import { siteConfig } from '@/data/site'
import { useLanguage } from '@/context/LanguageContext'

export function Footer() {
  const { t } = useLanguage()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-muted-foreground">
        <p className="font-mono text-xs" suppressHydrationWarning>
          {t('footer.copyright', { year: currentYear.toString() })}
        </p>

        <nav className="flex flex-wrap items-center gap-5 text-xs font-mono" aria-label="Footer">
          <Link
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            GitHub
          </Link>
          <Link
            href={siteConfig.links.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            Telegram
          </Link>
          <a href={siteConfig.links.email} className="hover:text-foreground transition-colors">
            {siteConfig.email}
          </a>
        </nav>
      </div>
    </footer>
  )
}
