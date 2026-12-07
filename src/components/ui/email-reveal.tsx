'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { getContactEmail } from '@/data/site'
import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'

interface EmailRevealProps {
  className?: string
}

export function EmailReveal({ className }: EmailRevealProps) {
  const { t } = useLanguage()
  const [revealedEmail, setRevealedEmail] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    }
  }, [])

  const handleReveal = () => {
    setRevealedEmail(getContactEmail())
  }

  const handleCopy = async () => {
    if (!revealedEmail) return
    try {
      await navigator.clipboard.writeText(revealedEmail)
      setCopied(true)
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  }

  if (!revealedEmail) {
    return (
      <button
        type="button"
        onClick={handleReveal}
        className={cn(
          'inline-flex items-center font-mono text-muted-foreground hover:text-foreground transition-colors underline decoration-border underline-offset-4 hover:decoration-foreground/50',
          className
        )}
      >
        {t('contact.emailReveal.show')}
      </button>
    )
  }

  return (
    <span className={cn('inline-flex flex-wrap items-center gap-2 font-mono', className)}>
      <a
        href={`mailto:${revealedEmail}`}
        className="text-foreground hover:text-accent transition-colors break-all"
      >
        {revealedEmail}
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-border text-xs text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors"
        aria-label={copied ? t('contact.emailReveal.copied') : t('contact.emailReveal.copy')}
      >
        {copied ? (
          <>
            <Check className="h-3 w-3 text-accent" aria-hidden="true" />
            <span>{t('contact.emailReveal.copied')}</span>
          </>
        ) : (
          <>
            <Copy className="h-3 w-3" aria-hidden="true" />
            <span>{t('contact.emailReveal.copy')}</span>
          </>
        )}
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? t('contact.emailReveal.copied') : ''}
      </span>
    </span>
  )
}
