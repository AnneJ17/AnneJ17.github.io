import type { Project } from './projectTypes'

// Your professional Android apps. To add one, copy a block and edit it.
export const androidProjects: Project[] = [
  {
    slug: 'stellantis-global-mobile-app',
    title: 'Stellantis Global Mobile App',
    byline: 'Concept Reply, for Stellantis',
    kind: 'android',
    description:
      'Stellantis’ global mobile app, used across regions and vehicle brands.',
    contribution:
      'Helped build the enrollment flow, investigated customer-reported issues, and resolved wearable-related problems.',
    tags: ['AWS', 'MQTT'],
    color: 'teal',
    links: [
      {
        label: 'View on Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.fca.myconnect.nafta',
      },
    ],
  },
  {
    slug: 'fifth-third-bank',
    title: 'Fifth Third Bank app',
    byline: 'Fifth Third Bank',
    kind: 'android',
    description: 'A multi-module Android banking app.',
    contribution:
      'Built goal flows, transaction features and smart savings.',
    tags: ['Coroutines', 'Flow', 'Hilt'],
    color: 'mustard',
    links: [
      {
        label: 'View on Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.clairmail.fth',
      },
    ],
  },
  {
    slug: 'universal-orlando-resort',
    title: 'Universal Orlando Resort app',
    byline: 'Universal Orlando Resort',
    kind: 'android',
    description: 'The mobile app for Universal Orlando Resort.',
    contribution:
      'Implemented push notifications, in-app messaging and deep links, and helped modularize the app.',
    tags: ['Retrofit', 'Room', 'MVVM'],
    color: 'coral',
    links: [
      {
        label: 'View on Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.universalstudios.orlandoresort',
      },
    ],
  },
  {
    slug: 'gospel-for-kids',
    title: 'Gospel for Kids',
    byline: 'The Church of Jesus Christ of Latter-day Saints',
    kind: 'android',
    description:
      'A children’s app from The Church of Jesus Christ of Latter-day Saints.',
    contribution:
      'Helped deliver the beta in three months, with custom navigation, a media player and persistent downloads.',
    tags: ['Flow', 'WorkManager', 'Room', 'Coil', 'Hilt'],
    color: 'charcoal',
    links: [
      {
        label: 'View on Google Play',
        href: 'https://play.google.com/store/apps/details?id=org.lds.gospelforkids',
      },
    ],
  },
]