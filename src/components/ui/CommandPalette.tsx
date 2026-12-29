import { useEffect, useMemo, useRef, useState } from 'react'
import { CONTACT_LINKS, PROJECTS } from '../../data/content'
import type { Project } from '../../types'
import { SearchIcon } from './Icons'

interface CommandPaletteProps {
  open: boolean
  theme: 'dark' | 'light'
  onClose: () => void
  onSelectProject: (project: Project) => void
  onNavigateProjects: () => void
  onToggleTheme: () => void
  onCopyEmail: () => void
}

interface CommandItem {
  id: string
  group: string
  label: string
  meta?: string
  action: () => void
}

export function CommandPalette({
  open,
  theme,
  onClose,
  onSelectProject,
  onNavigateProjects,
  onToggleTheme,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const commands = useMemo<CommandItem[]>(() => {
    const projectItems: CommandItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: p.title,
      meta: p.group,
      action: () => {
        onClose()
        onSelectProject(p)
      },
    }))

    const actionItems: CommandItem[] = [
      {
        id: 'all-projects',
        group: 'Navigate',
        label: 'View all projects',
        meta: '/projects',
        action: () => {
          onNavigateProjects()
          onClose()
        },
      },
      {
        id: 'copy-email',
        group: 'Actions',
        label: 'Copy email address',
        meta: 'birmehto@gmail.com',
        action: () => {
          onCopyEmail()
          onClose()
        },
      },
      {
        id: 'toggle-theme',
        group: 'Actions',
        label: theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
        meta: 'Appearance',
        action: () => {
          onToggleTheme()
          onClose()
        },
      },
      {
        id: 'open-resume',
        group: 'Actions',
        label: 'Open résumé (PDF)',
        meta: 'External',
        action: () => {
          window.open('/resume.pdf', '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
    ]

    const linkItems: CommandItem[] = CONTACT_LINKS.filter((l) => l.external).map((l) => ({
      id: `link-${l.href}`,
      group: 'Links',
      label: l.label,
      meta: '↗',
      action: () => {
        window.open(l.href, '_blank', 'noopener,noreferrer')
        onClose()
      },
    }))

    return [...actionItems, ...projectItems, ...linkItems]
  }, [theme, onClose, onSelectProject, onNavigateProjects, onToggleTheme, onCopyEmail])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        (c.meta?.toLowerCase().includes(q) ?? false),
    )
  }, [commands, query])

  useEffect(() => {
    setActiveIndex(0)
  }, [query, open])

  useEffect(() => {
    if (!open) {
      setQuery('')
      return
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    requestAnimationFrame(() => inputRef.current?.focus())

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0))
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault()
        filtered[activeIndex].action()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, filtered, activeIndex, onClose])

  if (!open) return null

  return (
    <div className="cmd-backdrop" role="dialog" aria-modal="true" aria-label="Command palette" onClick={onClose}>
      <div className="cmd-box" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-input-wrap">
          <SearchIcon size={15} className="cmd-search-icon" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a project, link, or action…"
            aria-label="Search commands"
          />
          <kbd>ESC</kbd>
        </div>

        <div className="cmd-list" role="listbox">
          {filtered.length === 0 ? (
            <div className="cmd-empty">No matching projects or actions.</div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={idx === activeIndex}
                className={`cmd-item${idx === activeIndex ? ' is-selected' : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={item.action}
              >
                <span className="cmd-item__group">{item.group}</span>
                <span className="cmd-item__label">{item.label}</span>
                {item.meta && <span className="cmd-item__meta">{item.meta}</span>}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
