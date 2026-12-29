import { useEffect, useRef } from 'react'
import type { Project } from '../../types'
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, CloseIcon } from './Icons'

interface ProjectDrawerProps {
  project: Project | null
  index: number
  total: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export function ProjectDrawer({
  project,
  index,
  total,
  onClose,
  onPrev,
  onNext,
}: ProjectDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLElement>(null)
  const lastFocusedRef = useRef<HTMLElement | null>(null)
  const wasOpen = useRef(false)

  useEffect(() => {
    if (!project) {
      if (wasOpen.current) {
        wasOpen.current = false
        lastFocusedRef.current?.focus?.()
        lastFocusedRef.current = null
      }
      return
    }

    if (!wasOpen.current) {
      wasOpen.current = true
      lastFocusedRef.current = document.activeElement as HTMLElement | null
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    requestAnimationFrame(() => closeBtnRef.current?.focus())

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key === 'ArrowLeft') {
        onPrev()
        return
      }
      if (e.key === 'ArrowRight') {
        onNext()
        return
      }
      if (e.key === 'Tab' && drawerRef.current) {
        const focusable = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        )
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose, onPrev, onNext])

  if (!project) return null

  const num = String(index + 1).padStart(2, '0')

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      onClick={onClose}
    >
      <aside ref={drawerRef} className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer__top">
          <span className="drawer__meta tabular-nums">
            {num} / {String(total).padStart(2, '0')} — {project.group.toLowerCase()}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            className="drawer__close"
            onClick={onClose}
            aria-label="Close project details"
          >
            esc
            <CloseIcon size={13} />
          </button>
        </div>

        <div className="drawer__hero">
          <span className="drawer__watermark tabular-nums" aria-hidden="true">
            {num}
          </span>
          <span className="drawer__kicker">{project.group.toLowerCase()}</span>
          <h2 id="drawer-title">{project.title}</h2>
        </div>

        <div className="drawer__content">
          <p className="drawer__desc">{project.description}</p>

          <div className="drawer__tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag.toLowerCase()}</span>
            ))}
          </div>

          <div className="drawer__links">
            {project.links.map((link, i) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={i === 0 ? 'btn btn--primary' : 'btn btn--ghost'}
              >
                {link.label.toLowerCase()}
                <ArrowUpRightIcon size={14} className="arr" />
              </a>
            ))}
          </div>
        </div>

        <div className="drawer__nav">
          <button type="button" onClick={onPrev} className="icon-label">
            <ArrowLeftIcon size={14} />
            previous
          </button>
          <button type="button" onClick={onNext} className="icon-label">
            next
            <ArrowRightIcon size={14} />
          </button>
        </div>
      </aside>
    </div>
  )
}
