import type { ContactLink, NavLink, Project, Skill, Stat } from '../types'

export const NAV_LINKS: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '/projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export const STATS: Stat[] = [
  { number: '3+', label: 'years with Flutter' },
  { number: '16+', label: 'apps shipped' },
  { number: '2', label: 'open-source packages' },
  { number: '8', label: 'clients worked with' },
]

export const SKILLS: Skill[] = [
  { id: 'flutter', name: 'Flutter', description: 'Cross-platform UI toolkit', icon: 'FL', color: 'blue' },
  { id: 'dart', name: 'Dart', description: 'Type-safe language', icon: 'DT', color: 'purple' },
  { id: 'python', name: 'Python', description: 'Backend scripting & automation', icon: 'PY', color: 'blue' },
  { id: 'kotlin', name: 'Kotlin', description: 'Native Android development', icon: 'KT', color: 'orange' },
  { id: 'riverpod', name: 'Riverpod', description: 'Reactive state management', icon: 'RP', color: 'green' },
  { id: 'bloc', name: 'Bloc', description: 'Predictable state container', icon: 'BC', color: 'orange' },
  { id: 'firebase', name: 'Firebase', description: 'Auth, Firestore, Functions', icon: 'FB', color: 'blue' },
  { id: 'supabase', name: 'Supabase', description: 'Open-source backend', icon: 'SB', color: 'green' },
  { id: 'rest', name: 'REST APIs', description: 'HTTP & GraphQL', icon: 'AP', color: 'pink' },
  { id: 'git', name: 'Git & CI/CD', description: 'GitHub Actions, Fastlane', icon: 'GC', color: 'teal' },
  { id: 'docker', name: 'Docker', description: 'Containerized environments', icon: 'DK', color: 'orange' },
  { id: 'ux', name: 'UX Design', description: 'User-centered design', icon: 'UX', color: 'purple' },
]

export const PROJECTS: Project[] = [
{
  "id": "freedium",
  "title": "Freedium",
  "description": "Share a Medium link from Android, save the story offline and pick up where you left off. Reading progress and preferences stay on the device.",
  "icon": "",
  "tags": [
    {
      "label": "Flutter",
      "variant": "default"
    },
    {
      "label": "Riverpod",
      "variant": "purple"
    },
    {
      "label": "Drift",
      "variant": "green"
    }
  ],
  "links": [
    {
      "label": "GitHub",
      "url": "https://github.com/birmehto/Freedium"
    },
    {
      "label": "Play Store",
      "url": "https://play.google.com/store/apps/details?id=com.bir.freedium"
    },
    {
      "label": "F-Droid",
      "url": "https://f-droid.org/packages/com.bir.freedium/"
    }
  ]
},
{
  "id": "promptlo",
  "title": "Promptlo",
  "description": "Search 3,700+ prompts offline with SQLite full-text search. Fill in template variables, preview the result and save it to a collection.",
  "icon": "",
  "tags": [
    {
      "label": "Flutter",
      "variant": "default"
    },
    {
      "label": "SQLite",
      "variant": "purple"
    },
    {
      "label": "Riverpod",
      "variant": "green"
    }
  ],
  "links": [
    {
      "label": "GitHub",
      "url": "https://github.com/birmehto/Promptlo"
    }
  ]
},
{
  "id": "jsonic",
  "title": "Jsonic",
  "description": "Inspect API responses in a tree, compare documents side by side and generate Dart models. A Dart parser takes over when Rust is unavailable.",
  "icon": "",
  "tags": [
    {
      "label": "Flutter",
      "variant": "default"
    },
    {
      "label": "Rust",
      "variant": "purple"
    },
    {
      "label": "FFI",
      "variant": "green"
    }
  ],
  "links": [
    {
      "label": "GitHub",
      "url": "https://github.com/birmehto/jsonic"
    }
  ]
},
{
  "id": "kitmedia",
  "title": "KitMedia Player",
  "description": "Find videos on your device, filter the library and control playback with gestures on phones, tablets and foldables.",
  "icon": "",
  "tags": [
    {
      "label": "Flutter",
      "variant": "default"
    },
    {
      "label": "GetX",
      "variant": "purple"
    },
    {
      "label": "Material 3",
      "variant": "green"
    }
  ],
  "links": [
    {
      "label": "GitHub",
      "url": "https://github.com/birmehto/kitmedia"
    }
  ]
},
{
  "id": "dropx",
  "title": "DropX",
  "description": "A searchable Flutter dropdown with keyboard navigation, focus management and automatic positioning above or below the field.",
  "icon": "",
  "tags": [
    {
      "label": "Flutter",
      "variant": "default"
    },
    {
      "label": "Dart",
      "variant": "purple"
    },
    {
      "label": "Package",
      "variant": "green"
    }
  ],
  "links": [
    {
      "label": "GitHub",
      "url": "https://github.com/birmehto/DropX"
    },
    {
      "label": "pub.dev",
      "url": "https://pub.dev/packages/dropx"
    }
  ]
},
{
  "id": "riverpod_timeline",
  "title": "Riverpod Timeline",
  "description": "Inspect provider changes, trace dependencies and replay a recorded session to find when state went wrong.",
  "icon": "",
  "tags": [
    {
      "label": "Flutter",
      "variant": "default"
    },
    {
      "label": "Riverpod",
      "variant": "purple"
    },
    {
      "label": "Package",
      "variant": "green"
    }
  ],
  "links": [
    {
      "label": "GitHub",
      "url": "https://github.com/birmehto/riverpod_timeline"
    }
  ]
},
  {
    id: 'oswal-solar-pump',
    title: 'Oswal Solar Pump',
    description: 'A comprehensive mobile solution for solar water pump management, monitoring, and service tracking across agricultural installations.',
    icon: '\u2600\uFE0F',
    tags: [
      { label: 'Flutter', variant: 'default' },
      { label: 'IoT', variant: 'orange' },
      { label: 'Bloc', variant: 'purple' },
    ],
    links: [
      { label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.solar.oswal' },
    ],
  },
  {
    id: 'lotus-digital-media',
    title: 'Lotus Digital Media',
    description: 'A digital signage platform for restaurants to manage and display dynamic ads, promotions, and menu content on TV screens in real time.',
    icon: '\uD83D\uDCFA',
    tags: [
      { label: 'Flutter', variant: 'default' },
      { label: 'Firebase', variant: 'green' },
      { label: 'Riverpod', variant: 'purple' },
    ],
    links: [
      { label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.lotus.digitalmedia' },
    ],
  },
  {
    id: 'hni360',
    title: 'HNI360',
    description: 'A business productivity platform for ticket management, team collaboration, and streamlined workflow tracking across organizations.',
    icon: '\uD83C\uDF10',
    tags: [
      { label: 'Flutter', variant: 'orange' },
      { label: 'REST API', variant: 'default' },
      { label: 'Bloc', variant: 'purple' },
    ],
    links: [
      { label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.ipopsolutions.hni360' },
      { label: 'App Store', url: 'https://apps.apple.com/in/app/hni360/id6761290498' },
    ],
  },
  {
    id: 'tracktide',
    title: 'Track Tide',
    description: 'A workforce management app for tracking work hours, leave requests, attendance, and GPS-verified check-ins with automated reporting.',
    icon: '\uD83D\uDCCB',
    tags: [
      { label: 'Flutter', variant: 'purple' },
      { label: 'Firebase', variant: 'green' },
      { label: 'Riverpod', variant: 'default' },
    ],
    links: [
      { label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.ipop.tracktide' },
      { label: 'App Store', url: 'https://apps.apple.com/in/app/track-tide/id6761369755' },
    ],
  },
  {
    id: 'aps-solar-pump',
    title: 'APS Solar Pump',
    description: 'An app for solar pump companies to streamline and manage solar pump installations in residential homes with engineer tracking and client management.',
    icon: '\u2600\uFE0F',
    tags: [
      { label: 'Flutter', variant: 'default' },
      { label: 'IoT', variant: 'orange' },
      { label: 'Bloc', variant: 'purple' },
    ],
    links: [
      { label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.aps.apssolarpump&hl=en' },
    ],
  },
  {
    id: 'dynamech',
    title: 'Dynamech',
    description: 'A comprehensive mechanical asset management and maintenance solution for tracking equipment, scheduling maintenance, and managing documentation.',
    icon: '\u2699\uFE0F',
    tags: [
      { label: 'Flutter', variant: 'orange' },
      { label: 'REST API', variant: 'default' },
      { label: 'Firebase', variant: 'green' },
    ],
    links: [
      { label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.app.dynamech&hl=en' },
    ],
  },
  {
    id: 'susieq-customer',
    title: 'SusieQ 105 Customer',
    description: 'A smart food ordering and pickup companion — browse menus, customize meals, place orders, and schedule pickups from your favorite restaurants.',
    icon: '\uD83C\uDF54',
    tags: [
      { label: 'Flutter', variant: 'default' },
      { label: 'Firebase', variant: 'green' },
      { label: 'Riverpod', variant: 'purple' },
    ],
    links: [
      { label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.susieq105.customer&hl=en' },
    ],
  },
  {
    id: 'susieq-branch',
    title: 'SusieQ 105 Branch',
    description: 'An operations app for staff and managers at SusieQ to manage live orders, track customer details, process customizations, and print thermal receipts.',
    icon: '\uD83C\uDFEA',
    tags: [
      { label: 'Flutter', variant: 'purple' },
      { label: 'Firebase', variant: 'green' },
      { label: 'REST API', variant: 'default' },
    ],
    links: [
      { label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.susieq105.branch&hl=en' },
    ],
  },
]

export const CONTACT_LINKS: ContactLink[] = [
  { icon: '\u2709', label: 'birmehto@gmail.com', href: 'mailto:birmehto@gmail.com' },
  { icon: '\u2328', label: 'github.com/birmehto', href: 'https://github.com/birmehto' },
  { icon: '\uD83D\uDD17', label: 'linkedin.com/in/birmehto', href: 'https://www.linkedin.com/in/birmehto' },
  { icon: '\uD835\uDDD8', label: '@birmehto', href: 'https://twitter.com/birmehto' },
]
