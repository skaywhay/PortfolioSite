'use client'

import { skills } from '@/data/site'
import { useLanguage } from '@/context/LanguageContext'

const skillRows = [
  { key: 'about.skills.frontend', items: skills.frontend },
  { key: 'about.skills.backend', items: skills.backend },
  { key: 'about.skills.tools', items: skills.tools },
]

export function AboutSection() {
  const { t } = useLanguage()

  return (
    <section id="about" className="border-t border-border py-16 sm:py-24 scroll-mt-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid md:grid-cols-[180px_1fr] gap-8 md:gap-12">
          <div>
            <h2
              id="about-heading"
              className="font-mono text-xs uppercase tracking-wider text-muted-foreground md:sticky md:top-20"
            >
              02 / {t('about.sectionLabel')}
            </h2>
          </div>

          <div className="min-w-0">
            <div className="space-y-4 text-base sm:text-lg text-foreground/90 leading-relaxed max-w-2xl">
              <p>{t('about.p1')}</p>
              <p className="text-muted-foreground">{t('about.p2')}</p>
            </div>

            <div className="mt-10">
              <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-3">
                {t('about.stackLabel')}
              </h3>
              <dl className="divide-y divide-border border-t border-b border-border">
                {skillRows.map((row) => (
                  <div
                    key={row.key}
                    className="grid sm:grid-cols-[140px_1fr] gap-1 sm:gap-4 py-3.5 items-baseline"
                  >
                    <dt className="font-mono text-xs text-muted-foreground">{t(row.key)}</dt>
                    <dd className="text-sm text-foreground/90 leading-relaxed">
                      {row.items.join(', ')}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
