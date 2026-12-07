'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/data/projects'
import { useLanguage } from '@/context/LanguageContext'
import { withBasePath } from '@/lib/utils'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { language, t } = useLanguage()

  const category = language === 'ru' ? project.categoryRu : project.category
  const description = language === 'ru' ? project.descriptionRu : project.description
  const liveLabel =
    project.liveLabelKey === 'releases' ? t('projects.releases') : t('projects.liveDemo')

  return (
    <article className="border border-border rounded-md p-5 sm:p-6 bg-card/40 hover:bg-card/80 transition-colors">
      {project.image && (
        <div className="relative aspect-[16/9] mb-5 overflow-hidden rounded border border-border bg-muted">
          <Image
            src={withBasePath(project.image)}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 760px"
          />
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 min-w-0">
          <h3 className="text-lg font-medium tracking-tight text-foreground">{project.title}</h3>
          <span className="font-mono text-xs text-muted-foreground">{category}</span>
        </div>

        <div className="flex flex-wrap items-center gap-4 shrink-0 font-mono text-xs">
          {project.liveUrl && (
            <Link
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 py-1 text-accent hover:underline"
            >
              <span>
                {liveLabel}
                <span className="sr-only"> ({project.title})</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
          {project.repoUrl && (
            <Link
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 py-1 text-muted-foreground hover:text-foreground transition-colors"
            >
              <span>
                {t('projects.viewCode')}
                <span className="sr-only"> ({project.title})</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>

      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">
        {description}
      </p>

      <ul
        className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground/90"
        aria-label={t('projects.tagsLabel')}
      >
        {project.tags.map((tag, idx) => (
          <li key={tag} className="inline-flex items-center gap-2">
            {idx > 0 && (
              <span aria-hidden="true" className="text-border">
                /
              </span>
            )}
            <span>{tag}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}
