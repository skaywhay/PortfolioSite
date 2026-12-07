'use client'

import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  return (
    <button
      type="button"
      onClick={() => setLanguage(language === 'en' ? 'ru' : 'en')}
      className={cn(
        'inline-flex items-center gap-1.5 min-h-[40px] px-2.5 py-1.5 rounded-md border border-border',
        'font-mono text-xs tracking-wide transition-colors hover:border-foreground/40',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
      )}
      aria-label={language === 'en' ? 'Switch to Russian' : 'Switch to English'}
    >
      <span className={language === 'en' ? 'text-foreground font-semibold' : 'text-muted-foreground'}>
        EN
      </span>
      <span className="text-border">/</span>
      <span className={language === 'ru' ? 'text-foreground font-semibold' : 'text-muted-foreground'}>
        RU
      </span>
    </button>
  )
}
