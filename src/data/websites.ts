import type { Project } from './projectTypes'

// Websites you've built, including freelance work.
// Add a "links" entry (for example a live website) when one exists.
export const websites: Project[] = [
  {
    slug: 'botanical-ritual',
    title: 'Botanical Ritual',
    kind: 'web',
    description:
      'An e-commerce website under development for an Ayurvedic product brand.',
    contribution: 'I built the front end.',
    tags: ['E-commerce'],
    status: 'In Progress',
    color: 'teal',
    links: [],
  },
  {
    slug: 'grizzly-hacks',
    title: 'Grizzly Hacks',
    byline: 'Georgia Gwinnett College',
    kind: 'web',
    description: 'A website built with a team for Georgia Gwinnett College.',
    contribution: 'I worked on the backend and database.',
    tags: ['Backend', 'Database'],
    color: 'mustard',
    links: [],
  },
]