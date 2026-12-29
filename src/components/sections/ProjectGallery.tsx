import { useState, type PointerEvent } from 'react'
import { Link } from 'react-router'
import { PROJECT_FILTERS, PROJECTS } from '../../data/content'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import type { Project, ProjectGroup } from '../../types'

interface ProjectGalleryProps {
  showAll?: boolean
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const px = x / rect.width - 0.5
    const py = y / rect.height - 0.5

    card.style.setProperty('--mx', `${x}px`)
    card.style.setProperty('--my', `${y}px`)
    card.style.setProperty('--glare-x', `${(x / rect.width) * 100}%`)
    card.style.setProperty('--glare-y', `${(y / rect.height) * 100}%`)

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const rotateX = (-py * 11).toFixed(2)
      const rotateY = (px * 13).toFixed(2)
      const art = card.querySelector<HTMLElement>('.art')
      if (art) {
        art.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
      }
    }
  }

  const handlePointerLeave = (event: PointerEvent<HTMLElement>) => {
    const art = event.currentTarget.querySelector<HTMLElement>('.art')
    if (art) {
      art.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
    }
  }

  return (
    <article
      className="project-card"
      style={{ animationDelay: `${Math.min(index * 70, 420)}ms` }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div aria-hidden="true" className={`art art--${project.id}`}>
        <span className="art__glare" />
        <strong className="art__label">
          {project.artSymbol && <span className="art__symbol">{project.artSymbol} </span>}
          {project.artLabel}
          {project.id === 'freedium' && <em>.</em>}
        </strong>
      </div>

      <small className="project-meta">{project.tags.join(' / ')}</small>
      <h3>{project.title}</h3>
      <p>{project.description}</p>

      <div className="links">
        {project.links.map((link) => (
          <a
            key={link.label}
            className="inline-link"
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.label} <span className="arrow">↗</span>
          </a>
        ))}
      </div>
    </article>
  )
}

export function ProjectGallery({ showAll = false }: ProjectGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectGroup>('All')
  const { ref, revealed } = useScrollReveal<HTMLElement>()

  const displayedProjects = showAll
    ? PROJECTS.filter((project) => activeFilter === 'All' || project.group === activeFilter)
    : PROJECTS.filter((project) => project.featured)

  const countLabel = String(displayedProjects.length).padStart(2, '0')

  return (
    <section
      id="work"
      ref={ref}
      className={`reveal-section${revealed ? ' is-revealed' : ''}`}
    >
      <div className="row">
        <h2>
          {showAll ? 'All projects' : 'Selected work'}
          <sup className="tabular-nums">{countLabel}</sup>
        </h2>
        {!showAll && (
          <Link className="inline-link" to="/projects">
            All projects <span className="arrow">↗</span>
          </Link>
        )}
      </div>

      {showAll && (
        <div className="tabs" role="group" aria-label="Filter projects by category">
          {PROJECT_FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={filter === activeFilter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      )}

      <div className="grid" key={activeFilter}>
        {displayedProjects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}
