import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { Magnetic } from '../ui/Magnetic'

export function Header() {
  const { pathname } = useLocation()
  const isProjects = pathname.replace(/\/$/, '') === '/projects'
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let rafId = 0

    const updateProgress = () => {
      rafId = 0
      const scrollTop = window.scrollY
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0)
    }

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress)
      }
    }

    updateProgress()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [pathname])

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="brand" aria-label="Bir Mehto home">
          bm<em>.</em>
        </Link>

        <nav aria-label="Main navigation">
          <Link to="/projects" className="nav-link" aria-current={isProjects ? 'page' : undefined}>
            Work
          </Link>
          <Link to="/#about" className="nav-link">
            About
          </Link>
          <Link to="/#skills" className="nav-link">
            Skills
          </Link>
        </nav>

        <Magnetic strength={0.22}>
          <Link className="outline" to="/#contact">
            Get in touch <span className="arrow">↗</span>
          </Link>
        </Magnetic>
      </div>

      <div
        className="scroll-progress"
        aria-hidden="true"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  )
}
