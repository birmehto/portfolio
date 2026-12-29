export type ProjectGroup = 'Apps' | 'Packages' | 'Client work'

export interface ProjectLink {
  label: string
  url: string
}

export interface Project {
  id: string
  title: string
  description: string
  group: ProjectGroup
  featured?: boolean
  tags: string[]
  links: ProjectLink[]
  artLabel: string
  artSymbol?: string
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface ContactLink {
  label: string
  href: string
  external?: boolean
}
