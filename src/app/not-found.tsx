'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button, buttonVariants } from '@/components/ui/button'
import { useLanguage } from '@/context/LanguageContext'

export default function NotFound() {
  const { t } = useLanguage()
  const router = useRouter()

  const handleGoBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back()
    } else {
      router.push('/')
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8 py-24 sm:py-32">
      <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-4">404</p>
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-3">
        {t('notFound.title')}
      </h1>
      <p className="text-base text-muted-foreground max-w-md mb-8">{t('notFound.description')}</p>

      <div className="flex flex-wrap items-center gap-3 mb-10">
        <Link href="/" className={buttonVariants({ size: 'lg' })}>
          {t('notFound.goHome')}
        </Link>
        <Button type="button" variant="outline" size="lg" onClick={handleGoBack}>
          {t('notFound.goBack')}
        </Button>
      </div>

      <nav aria-label={t('notFound.quickLinksTitle')} className="border-t border-border pt-6">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-3">
          {t('notFound.quickLinksTitle')}
        </p>
        <div className="flex flex-wrap gap-5 font-mono text-sm">
          <Link href="/#projects" className="text-foreground hover:text-accent transition-colors">
            {t('nav.projects')}
          </Link>
          <Link href="/#about" className="text-foreground hover:text-accent transition-colors">
            {t('nav.about')}
          </Link>
          <Link href="/#contact" className="text-foreground hover:text-accent transition-colors">
            {t('nav.contact')}
          </Link>
        </div>
      </nav>
    </div>
  )
}
