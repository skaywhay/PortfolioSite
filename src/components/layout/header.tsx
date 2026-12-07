'use client'

import * as React from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { navItems } from '@/data/site'
import { LanguageSwitcher } from '@/components/ui/language-switcher'
import { useLanguage } from '@/context/LanguageContext'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const { t } = useLanguage()

  React.useEffect(() => {
    if (!mobileMenuOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border/70">
      <nav className="mx-auto max-w-5xl px-5 sm:px-8" aria-label="Primary">
        <div className="flex h-14 items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center min-h-[44px] font-mono text-sm font-medium tracking-tight text-foreground hover:text-accent transition-colors"
            aria-label="SkyWhy home"
          >
            skywhy
          </Link>

          <div className="flex items-center gap-4 sm:gap-6">
            <div className="hidden md:flex md:items-center md:gap-6">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={`/${item.href}`}
                  className="py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {t(`nav.${item.label.toLowerCase()}`)}
                </Link>
              ))}
            </div>

            <LanguageSwitcher />

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden flex h-10 w-10 items-center justify-center rounded-md border border-border text-muted-foreground hover:text-foreground transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={mobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div id="mobile-nav" className="md:hidden border-t border-border py-2 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={`/${item.href}`}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center min-h-[44px] px-2 rounded-md text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
              >
                {t(`nav.${item.label.toLowerCase()}`)}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  )
}
