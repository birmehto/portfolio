import { forwardRef, type PointerEvent } from 'react'
import type { Project } from '../../types'
import { ArrowUpRightIcon } from './Icons'

interface ProjectCardProps {
  project: Project
  index: number
  className?: string
  style?: React.CSSProperties
  onOpen: (project: Project) => void
}

export const ProjectCard = forwardRef<HTMLElement, ProjectCardProps>(function ProjectCard(
  { project, index, className = '', style, onOpen },
  ref,
) {
  const num = String(index + 1).padStart(2, '0')

  const handleMove = (e: PointerEvent<HTMLElement>) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const cx = e.clientX - rect.left
    const cy = e.clientY - rect.top
    card.style.setProperty('--mx', `${cx.toFixed(1)}px`)
    card.style.setProperty('--my', `${cy.toFixed(1)}px`)

    if (
      window.matchMedia('(hover: hover)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const px = cx / Math.max(1, rect.width) - 0.5
      const py = cy / Math.max(1, rect.height) - 0.5
      card.style.setProperty('--rx', `${(-py * 5).toFixed(2)}deg`)
      card.style.setProperty('--ry', `${(px * 6).toFixed(2)}deg`)
    }
  }

  const handleLeave = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty('--rx', '0deg')
    e.currentTarget.style.setProperty('--ry', '0deg')
  }

  return (
    <article
      ref={ref}
      className={`tcard ${className}`}
      style={style}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen(project)
        }
      }}
    >
      <div className="tcard__glow" aria-hidden="true" />
      <span className="tcard__watermark tabular-nums" aria-hidden="true">
        {num}
      </span>

      <div className="tcard__top">
        <div className="tcard__eyebrow">
          <span className="tcard__num tabular-nums">{num}</span>
          <span className="tcard__dot" aria-hidden="true" />
          <span className="tcard__group">{project.group.toLowerCase()}</span>
        </div>
        <span className="tcard__go" aria-hidden="true">
          <ArrowUpRightIcon size={15} />
        </span>
      </div>

      <h3 className="tcard__title">{project.title}</h3>
      <p className="tcard__desc">{project.description}</p>

      <div className="tcard__tags">
        {project.tags.map((tag) => (
          <span key={tag}>{tag.toLowerCase()}</span>
        ))}
      </div>

      <div className="tcard__foot" onClick={(e) => e.stopPropagation()}>
        <div className="tcard__links">
          {project.links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on ${link.label}`}
            >
              {link.label.toLowerCase()}
              <ArrowUpRightIcon size={12} />
            </a>
          ))}
        </div>
        <button
          type="button"
          className="tcard__more"
          onClick={() => onOpen(project)}
        >
          details
        </button>
      </div>
    </article>
  )
})
