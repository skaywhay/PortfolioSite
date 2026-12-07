'use client'

import { ArrowUpRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { siteConfig } from '@/data/site'
import { useLanguage } from '@/context/LanguageContext'

export function ContactSection() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="border-t border-border py-16 sm:py-24 scroll-mt-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid md:grid-cols-[180px_1fr] gap-8 md:gap-12">
          <div>
            <h2
              id="contact-heading"
              className="font-mono text-xs uppercase tracking-wider text-muted-foreground md:sticky md:top-20"
            >
              03 / {t('contact.sectionLabel')}
            </h2>
          </div>

          <div className="min-w-0 space-y-6">
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl">
              {t('contact.subtitle')}
            </p>

            <div>
              <a
                href={siteConfig.links.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ size: 'lg', className: 'gap-2' })}
              >
                <span>
                  {t('contact.telegramCta')} ({siteConfig.social.telegram})
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <dl className="divide-y divide-border border-t border-b border-border max-w-2xl">
              <div className="grid grid-cols-[100px_1fr] py-3 items-baseline gap-4">
                <dt className="font-mono text-xs text-muted-foreground">
                  {t('contact.contacts.telegram')}
                </dt>
                <dd>
                  <a
                    href={siteConfig.links.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-sm text-foreground hover:text-accent transition-colors"
                  >
                    <span>{siteConfig.social.telegram}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>

              <div className="grid grid-cols-[100px_1fr] py-3 items-baseline gap-4">
                <dt className="font-mono text-xs text-muted-foreground">
                  {t('contact.contacts.email')}
                </dt>
                <dd>
                  <a
                    href={siteConfig.links.email}
                    className="font-mono text-sm text-foreground hover:text-accent transition-colors break-all"
                  >
                    {siteConfig.email}
                  </a>
                </dd>
              </div>

              <div className="grid grid-cols-[100px_1fr] py-3 items-baseline gap-4">
                <dt className="font-mono text-xs text-muted-foreground">
                  {t('contact.contacts.github')}
                </dt>
                <dd>
                  <a
                    href={siteConfig.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-sm text-foreground hover:text-accent transition-colors"
                  >
                    <span>{siteConfig.social.github}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
