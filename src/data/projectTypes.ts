import type { Accent } from './whatIDo'

// Panel colors available for project cards.
export type ProjectColor = Accent | 'charcoal'

export type ProjectLink = {
  label: string
  href: string
}

export type Project = {
  slug: string
  title: string
  // A short line under the title, e.g. who it was built for.
  byline?: string
  kind: 'android' | 'web' | 'experiment'
  description: string
  // What you personally did. Leave it out if you don't want this line.
  contribution?: string
  tags: string[]
  // Shown as a small label on the card, e.g. "In Progress".
  status?: string
  color: ProjectColor
  // Leave empty ([]) when there is nothing to link to yet.
  links: ProjectLink[]
}