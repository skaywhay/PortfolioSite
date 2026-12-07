'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { getFeaturedProjects, getAllProjects } from '@/data/projects'
import { siteConfig } from '@/data/site'
import { ProjectCard } from './project-card'
import { useLanguage } from '@/context/LanguageContext'

export function ProjectsSection() {
  const { language, t } = useLanguage()
  const featuredProjects = getFeaturedProjects()
  const allProjects = getAllProjects()
  const otherProjects = allProjects.filter((p) => !p.featured)

  return (
    <section id="projects" className="border-t border-border py-16 sm:py-24 scroll-mt-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid md:grid-cols-[180px_1fr] gap-8 md:gap-12">
          <div>
            <h2
              id="projects-heading"
              className="font-mono text-xs uppercase tracking-wider text-muted-foreground md:sticky md:top-20"
            >
              01 / {t('projects.sectionLabel')}
            </h2>
          </div>

          <div className="min-w-0 space-y-12">
            <p className="text-base sm:text-lg text-muted-foreground">{t('projects.subtitle')}</p>

            {featuredProjects.length > 0 && (
              <div className="space-y-4">
                {featuredProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            )}

            {otherProjects.length > 0 && (
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-4">
                  {t('projects.moreTitle')}
                </h3>
                <div className="divide-y divide-border border-t border-b border-border">
                  {otherProjects.map((project) => {
                    const summary =
                      language === 'ru' ? project.shortDescriptionRu : project.shortDescription
                    return (
                      <article
                        key={project.id}
                        className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                            <h4 className="text-base font-medium text-foreground">{project.title}</h4>
                            <span className="font-mono text-xs text-muted-foreground">
                              {project.tags.join(' / ')}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground">{summary}</p>
                        </div>

                        {project.repoUrl && (
                          <Link
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 shrink-0 py-1 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
                          >
                            <span>
                              {t('projects.viewCode')}
                              <span className="sr-only"> ({project.title})</span>
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        )}
                      </article>
                    )
                  })}
                </div>
              </div>
            )}

            <div>
              <Link
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-1 font-mono text-sm text-foreground hover:text-accent transition-colors"
              >
                <span>{t('projects.viewAll')}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
