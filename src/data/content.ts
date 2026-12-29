import type { ContactLink, Project, ProjectGroup, SkillGroup } from '../types'

export const PROJECT_FILTERS: readonly ('All' | ProjectGroup)[] = [
  'All',
  'Apps',
  'Packages',
  'Client work',
] as const

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Mobile & UI',
    items: ['Flutter', 'Dart', 'Material 3', 'Android TV', 'Foldables', 'Custom Canvas', 'Animations', 'Responsive UI'],
  },
  {
    category: 'State & Data',
    items: ['Riverpod', 'Bloc / Cubit', 'GetX', 'Drift', 'SQLite (FTS5)', 'SharedPrefs', 'Clean Arch', 'Offline-First'],
  },
  {
    category: 'Backend & Native',
    items: ['Kotlin', 'Rust / FFI', 'Firebase', 'Supabase', 'REST APIs', 'GraphQL', 'IoT / MQTT', 'Python'],
  },
  {
    category: 'Ship & Tools',
    items: ['Git & GitHub Actions', 'Fastlane', 'Docker', 'Play Store', 'App Store', 'F-Droid', 'Thermal POS', 'GPS / Maps'],
  },
]

export const PROJECTS: Project[] = [
  {
    id: 'freedium',
    title: 'Freedium',
    description:
      'Share a Medium link from Android, save the story offline and pick up where you left off. Reading progress and preferences stay on the device.',
    group: 'Apps',
    featured: true,
    tags: ['Flutter', 'Riverpod', 'Drift'],
    artLabel: 'Freedium',
    links: [
      { label: 'GitHub', url: 'https://github.com/birmehto/Freedium' },
      {
        label: 'Play Store',
        url: 'https://play.google.com/store/apps/details?id=com.bir.freedium',
      },
      {
        label: 'F-Droid',
        url: 'https://f-droid.org/packages/com.bir.freedium/',
      },
    ],
  },
  {
    id: 'promptlo',
    title: 'Promptlo',
    description:
      'Search 3,700+ prompts offline with SQLite full-text search. Fill in template variables, preview the result and save it to a collection.',
    group: 'Apps',
    featured: true,
    tags: ['Flutter', 'SQLite', 'Riverpod'],
    artLabel: 'Promptlo',
    artSymbol: '✳',
    links: [{ label: 'GitHub', url: 'https://github.com/birmehto/Promptlo' }],
  },
  {
    id: 'jsonic',
    title: 'Jsonic',
    description:
      'Inspect API responses in a tree, compare documents side by side and generate Dart models. A Dart parser takes over when Rust is unavailable.',
    group: 'Apps',
    featured: true,
    tags: ['Flutter', 'Rust', 'FFI'],
    artLabel: 'Jsonic',
    artSymbol: '{ }',
    links: [{ label: 'GitHub', url: 'https://github.com/birmehto/jsonic' }],
  },
  {
    id: 'kitmedia',
    title: 'KitMedia Player',
    description:
      'Find videos on your device, filter the library and control playback with gestures on phones, tablets and foldables.',
    group: 'Apps',
    featured: true,
    tags: ['Flutter', 'GetX', 'Material 3'],
    artLabel: 'KitMedia',
    artSymbol: '▶',
    links: [{ label: 'GitHub', url: 'https://github.com/birmehto/kitmedia' }],
  },
  {
    id: 'dropx',
    title: 'DropX',
    description:
      'A searchable Flutter dropdown with keyboard navigation, focus management and automatic positioning above or below the field.',
    group: 'Packages',
    tags: ['Flutter', 'Dart', 'Package'],
    artLabel: 'DropX',
    artSymbol: '▾',
    links: [
      { label: 'GitHub', url: 'https://github.com/birmehto/DropX' },
      { label: 'pub.dev', url: 'https://pub.dev/packages/dropx' },
    ],
  },
  {
    id: 'riverpod_timeline',
    title: 'Riverpod Timeline',
    description:
      'Inspect provider changes, trace dependencies and replay a recorded session to find when state went wrong.',
    group: 'Packages',
    tags: ['Flutter', 'Riverpod', 'Package'],
    artLabel: 'Timeline',
    artSymbol: '◎',
    links: [
      { label: 'GitHub', url: 'https://github.com/birmehto/riverpod_timeline' },
    ],
  },
  {
    id: 'oswal-solar-pump',
    title: 'Oswal Solar Pump',
    description:
      'A comprehensive mobile solution for solar water pump management, monitoring, and service tracking across agricultural installations.',
    group: 'Client work',
    tags: ['Flutter', 'IoT', 'Bloc'],
    artLabel: 'Oswal',
    artSymbol: '☼',
    links: [
      {
        label: 'Play Store',
        url: 'https://play.google.com/store/apps/details?id=com.solar.oswal',
      },
    ],
  },
  {
    id: 'lotus-digital-media',
    title: 'Lotus Digital Media',
    description:
      'A digital signage platform for restaurants to manage and display dynamic ads, promotions, and menu content on TV screens in real time.',
    group: 'Client work',
    tags: ['Flutter', 'Firebase', 'Riverpod'],
    artLabel: 'Lotus TV',
    artSymbol: '▣',
    links: [
      {
        label: 'Play Store',
        url: 'https://play.google.com/store/apps/details?id=com.lotus.digitalmedia',
      },
    ],
  },
  {
    id: 'hni360',
    title: 'HNI360',
    description:
      'A business productivity platform for ticket management, team collaboration, and streamlined workflow tracking across organizations.',
    group: 'Client work',
    tags: ['Flutter', 'REST API', 'Bloc'],
    artLabel: 'HNI360',
    artSymbol: '◈',
    links: [
      {
        label: 'Play Store',
        url: 'https://play.google.com/store/apps/details?id=com.ipopsolutions.hni360',
      },
      {
        label: 'App Store',
        url: 'https://apps.apple.com/in/app/hni360/id6761290498',
      },
    ],
  },
  {
    id: 'tracktide',
    title: 'Track Tide',
    description:
      'A workforce management app for tracking work hours, leave requests, attendance, and GPS-verified check-ins with automated reporting.',
    group: 'Client work',
    tags: ['Flutter', 'Firebase', 'Riverpod'],
    artLabel: 'Track Tide',
    artSymbol: '◷',
    links: [
      {
        label: 'Play Store',
        url: 'https://play.google.com/store/apps/details?id=com.ipop.tracktide',
      },
      {
        label: 'App Store',
        url: 'https://apps.apple.com/in/app/track-tide/id6761369755',
      },
    ],
  },
  {
    id: 'aps-solar-pump',
    title: 'APS Solar Pump',
    description:
      'An app for solar pump companies to streamline and manage solar pump installations in residential homes with engineer tracking and client management.',
    group: 'Client work',
    tags: ['Flutter', 'IoT', 'Bloc'],
    artLabel: 'APS Solar',
    artSymbol: '✦',
    links: [
      {
        label: 'Play Store',
        url: 'https://play.google.com/store/apps/details?id=com.aps.apssolarpump&hl=en',
      },
    ],
  },
  {
    id: 'dynamech',
    title: 'Dynamech',
    description:
      'A comprehensive mechanical asset management and maintenance solution for tracking equipment, scheduling maintenance, and managing documentation.',
    group: 'Client work',
    tags: ['Flutter', 'REST API', 'Firebase'],
    artLabel: 'Dynamech',
    artSymbol: '⚙',
    links: [
      {
        label: 'Play Store',
        url: 'https://play.google.com/store/apps/details?id=com.app.dynamech&hl=en',
      },
    ],
  },
  {
    id: 'susieq-customer',
    title: 'SusieQ 105 Customer',
    description:
      'A smart food ordering and pickup companion — browse menus, customize meals, place orders, and schedule pickups from your favorite restaurants.',
    group: 'Client work',
    tags: ['Flutter', 'Firebase', 'Riverpod'],
    artLabel: 'SusieQ 105',
    artSymbol: '●',
    links: [
      {
        label: 'Play Store',
        url: 'https://play.google.com/store/apps/details?id=com.susieq105.customer&hl=en',
      },
    ],
  },
  {
    id: 'susieq-branch',
    title: 'SusieQ 105 Branch',
    description:
      'An operations app for staff and managers at SusieQ to manage live orders, track customer details, process customizations, and print thermal receipts.',
    group: 'Client work',
    tags: ['Flutter', 'Firebase', 'REST API'],
    artLabel: 'Branch POS',
    artSymbol: '▤',
    links: [
      {
        label: 'Play Store',
        url: 'https://play.google.com/store/apps/details?id=com.susieq105.branch&hl=en',
      },
    ],
  },
]

export const CONTACT_LINKS: ContactLink[] = [
  { label: 'birmehto@gmail.com', href: 'mailto:birmehto@gmail.com' },
  { label: 'github.com/birmehto', href: 'https://github.com/birmehto', external: true },
  { label: 'linkedin.com/in/birmehto', href: 'https://www.linkedin.com/in/birmehto', external: true },
  { label: '@birmehto', href: 'https://twitter.com/birmehto', external: true },
]
