import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeftIcon, ArrowUpRightIcon, GridIcon, ListIcon } from '../components/ui/Icons'
import { ProjectCard } from '../components/ui/ProjectCard'
import { PROJECT_FILTERS, PROJECTS } from '../data/content'
import type { Project, ProjectGroup } from '../types'

interface ProjectsPageProps {
  onOpenProject: (project: Project) => void
  onTick: () => void
}

export function ProjectsPage({ onOpenProject, onTick }: ProjectsPageProps) {
  const [filter, setFilter] = useState<'All' | ProjectGroup>('All')
  const [query, setQuery] = useState('')
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const searchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLTextAreaElement) &&
        !e.metaKey &&
        !e.ctrlKey
      ) {
        e.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PROJECTS.filter((p) => {
      const matchesGroup = filter === 'All' || p.group === filter
      if (!matchesGroup) return false
      if (!q) return true
      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.group.toLowerCase().includes(q)
      )
    })
  }, [filter, query])

  return (
    <main id="main-content" tabIndex={-1} className="projects-page">
      <section className="projects-hero">
        <Link to="/" className="back-link icon-label" onClick={onTick}>
          <ArrowLeftIcon size={14} /> home
        </Link>
        <h1>
          <span className="mask">
            <span className="mask__in">
              all <span className="serif">projects</span>
              <span className="acid-dot">.</span>
            </span>
          </span>
        </h1>
        <p className="projects-sub">
          indie apps, open-source packages, and shipped client software —{' '}
          <span className="proj-count tabular-nums">
            {filtered.length} of {PROJECTS.length}
          </span>
        </p>

        <div className="projects-toolbar">
          <div className="filter-pills" role="group" aria-label="Filter projects">
            {PROJECT_FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={item === filter}
                onClick={() => {
                  setFilter(item)
                  onTick()
                }}
              >
                {item.toLowerCase()}
              </button>
            ))}
          </div>

          <div className="toolbar-right">
            <input
              ref={searchRef}
              type="search"
              className="proj-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="filter… (/)"
              aria-label="Search projects"
            />
            <div className="mode-switch" role="group" aria-label="View layout">
              <button
                type="button"
                className="icon-label"
                aria-pressed={view === 'grid'}
                onClick={() => { setView('grid'); onTick() }}
              >
                <GridIcon size={13} /> grid
              </button>
              <button
                type="button"
                className="icon-label"
                aria-pressed={view === 'list'}
                onClick={() => { setView('list'); onTick() }}
              >
                <ListIcon size={13} /> list
              </button>
            </div>
          </div>
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="projects-empty">
          no projects match &ldquo;{query}&rdquo;.
          <button
            type="button"
            className="lab-btn"
            onClick={() => { setQuery(''); setFilter('All') }}
          >
            reset
          </button>
        </div>
      ) : view === 'grid' ? (
        <div className="gallery projects-grid-all" key={`g-${filter}-${query}`}>
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              className="card--enter"
              style={{ animationDelay: `${Math.min(idx * 40, 280)}ms` }}
              onOpen={onOpenProject}
            />
          ))}
        </div>
      ) : (
        <div className="ledger projects-ledger-all" key={`l-${filter}-${query}`}>
          {filtered.map((project) => (
            <article
              key={project.id}
              className="ledger__row"
              onClick={() => onOpenProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onOpenProject(project)
                }
              }}
            >
              <div className="ledger__title">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
              <span className="ledger__tags">{project.tags.slice(0, 2).join(' · ')}</span>
              <span className="ledger__arrow" aria-hidden="true">
                <ArrowUpRightIcon size={15} />
              </span>
            </article>
          ))}
        </div>
      )}
    </main>
  )
}
