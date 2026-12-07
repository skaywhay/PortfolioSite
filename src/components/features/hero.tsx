'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { siteConfig } from '@/data/site'
import { useLanguage } from '@/context/LanguageContext'

export function Hero() {
  const { t } = useLanguage()

  return (
    <section id="home" className="mx-auto max-w-5xl px-5 sm:px-8 pt-16 pb-16 sm:pt-24 sm:pb-24">
      <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-5">
        {t('hero.kicker')}
      </p>

      <h1
        id="hero-heading"
        className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.12] max-w-2xl text-foreground mb-6"
      >
        {t('hero.title')}
      </h1>

      <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed mb-8">
        {t('hero.description')}
      </p>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <a
          href={siteConfig.links.telegram}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ size: 'lg', className: 'gap-1.5' })}
        >
          <span>{t('hero.ctaPrimary')}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>

        <Link
          href={siteConfig.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 py-2 text-sm font-mono text-muted-foreground hover:text-foreground transition-colors"
        >
          <span>{t('hero.ctaSecondary')}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>

        <a
          href={siteConfig.links.email}
          className="inline-flex items-center py-2 text-sm font-mono text-muted-foreground hover:text-foreground transition-colors"
        >
          {siteConfig.email}
        </a>
      </div>
    </section>
  )
}
