import {
  ExternalLink,
  FlaskConical,
  Globe,
  Smartphone,
  type LucideIcon,
} from 'lucide-react'
import type { Project, ProjectColor } from '../data/projectTypes'
import Reveal from './Reveal'

const panelStyles: Record<ProjectColor, string> = {
  teal: 'bg-deep-teal text-white',
  mustard: 'bg-mustard text-charcoal',
  coral: 'bg-coral text-charcoal',
  charcoal: 'bg-charcoal text-white',
}

const kindInfo: Record<Project['kind'], { label: string; icon: LucideIcon }> = {
  android: { label: 'Android app', icon: Smartphone },
  web: { label: 'Website', icon: Globe },
  experiment: { label: 'Experiment', icon: FlaskConical },
}

type ProjectCardProps = {
  project: Project
  index?: number
}

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const { label, icon: Icon } = kindInfo[project.kind]

  return (
    <Reveal delay={(index % 2) * 0.1} className="h-full">
      <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_8px_30px_rgb(24_38_43/0.08)]">
        {/* Colored header panel */}
        <div
          className={`relative h-40 overflow-hidden p-5 ${panelStyles[project.color]}`}
        >
          <span
            aria-hidden="true"
            className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-white/15"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-6 right-16 h-8 w-8 rounded-full bg-white/20"
          />

          <div className="relative flex items-start justify-between gap-2">
            <span className="rounded-full bg-white/85 px-3 py-1 text-sm font-semibold text-charcoal">
              {label}
            </span>
            {project.status && (
              <span className="rounded-full bg-white/85 px-3 py-1 text-sm font-semibold text-charcoal">
                {project.status}
              </span>
            )}
          </div>

          <span aria-hidden="true" className="absolute bottom-5 left-5">
            <Icon size={44} />
          </span>
        </div>

        {/* Card text */}
        <div className="flex flex-1 flex-col p-6">
          <h4 className="text-2xl font-bold">{project.title}</h4>
          {project.byline && (
            <p className="mt-1 text-sm font-medium text-charcoal/70">
              {project.byline}
            </p>
          )}

          <p className="mt-4 text-base text-charcoal/80">
            {project.description}
          </p>
          {project.contribution && (
            <p className="mt-2 text-base text-charcoal/80">
              <span className="font-semibold text-deep-teal">My part: </span>
              {project.contribution}
            </p>
          )}

          {project.tags.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full bg-cream px-3 py-1 text-sm font-medium text-charcoal/80"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}

          {project.links.length > 0 && (
            <div className="mt-auto flex flex-wrap gap-x-5 gap-y-1 pt-5">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 font-semibold text-deep-teal underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-teal"
                >
                  {link.label}
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>
      </article>
    </Reveal>
  )
}