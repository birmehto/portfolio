import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router'
import { CommandPalette } from './components/ui/CommandPalette'
import { ConfettiBurst } from './components/ui/ConfettiBurst'
import { FloatingDock } from './components/ui/FloatingDock'
import {
  ArrowRightIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
  VolumeOffIcon,
  VolumeOnIcon,
} from './components/ui/Icons'
import { ProjectCard } from './components/ui/ProjectCard'
import { ProjectDrawer } from './components/ui/ProjectDrawer'
import { TechIcon } from './components/ui/TechIcons'
import { CONTACT_LINKS, PROJECTS, SKILL_GROUPS } from './data/content'
import { ProjectsPage } from './pages/ProjectsPage'
import type { Project } from './types'
import { playPop, playTick } from './utils/sound'

const ScrollScene3D = lazy(() =>
  import('./components/three/ScrollScene3D').then((m) => ({ default: m.ScrollScene3D })),
)

type Theme = 'dark' | 'light'

const FEATURED = PROJECTS.filter((p) => p.featured)
const VIBES = ['shipping', 'fixing state bugs', 'reading docs', 'tuning 120fps', 'drinking chai']
const ACCENTS = ['#c8ff3d', '#ff5e28', '#60a5fa', '#f472b6']
const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1)
      const raf = requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      })
      return () => cancelAnimationFrame(raf)
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])
  return null
}

function HomeScreen({
  accent,
  onOpenProject,
  onCopyEmail,
  onChangeAccent,
  onTick,
}: {
  accent: string
  onOpenProject: (project: Project) => void
  onCopyEmail: () => void
  onChangeAccent: (hex: string) => void
  onTick: () => void
}) {
  const heroLineARef = useRef<HTMLSpanElement>(null)
  const heroLineBRef = useRef<HTMLSpanElement>(null)
  const ghostTrackRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLElement | null)[]>([])

  // Continuous 60fps scroll-scrubbed transforms
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0

    const update = () => {
      raf = 0
      const y = window.scrollY
      const vh = window.innerHeight || 800
      const isDesktop = window.innerWidth > 860

      const heroShift = Math.min(1, y / (vh * 0.9))
      if (heroLineARef.current) {
        heroLineARef.current.style.transform = isDesktop
          ? `translate3d(${(-heroShift * 84).toFixed(1)}px, 0, 0)`
          : `translate3d(0, ${(-heroShift * 18).toFixed(1)}px, 0)`
      }
      if (heroLineBRef.current) {
        heroLineBRef.current.style.transform = isDesktop
          ? `translate3d(${(heroShift * 84).toFixed(1)}px, 0, 0)`
          : `translate3d(0, ${(-heroShift * 12).toFixed(1)}px, 0)`
      }

      if (ghostTrackRef.current) {
        ghostTrackRef.current.style.transform = `translate3d(${(-y * (isDesktop ? 0.4 : 0.22)).toFixed(1)}px, 0, 0)`
      }

      for (const card of cardRefs.current) {
        if (!card) continue
        if (!isDesktop) {
          card.style.transform = ''
          card.style.opacity = '1'
          continue
        }
        const r = card.getBoundingClientRect()
        const raw = (vh * 0.96 - r.top) / (vh * 0.62)
        const p = Math.min(1, Math.max(0, raw))
        const ease = 1 - Math.pow(1 - p, 3)
        const rotX = (1 - ease) * 18
        const ty = (1 - ease) * 44
        const sc = 0.94 + ease * 0.06
        card.style.transform = `perspective(1100px) translate3d(0, ${ty.toFixed(1)}px, 0) rotateX(${rotX.toFixed(2)}deg) scale(${sc.toFixed(3)})`
        card.style.opacity = `${(0.32 + ease * 0.68).toFixed(3)}`
      }
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <main id="main-content" tabIndex={-1}>
      {/* Full-viewport Kinetic Hero */}
      <section className="hero-cinema" aria-label="Introduction">
        <div className="hero-cinema__content">
          <h1 className="hero-cinema__title">
            <span className="mask">
              <span ref={heroLineARef} className="mask__in split-line" style={{ animationDelay: '60ms' }}>
                i make <span className="serif">cool apps</span>
              </span>
            </span>
            <span className="mask">
              <span ref={heroLineBRef} className="mask__in split-line" style={{ animationDelay: '150ms' }}>
                &amp; dev tools<span className="acid-dot">.</span>
              </span>
            </span>
          </h1>

          <p className="hero-cinema__bio fade-in" style={{ animationDelay: '240ms' }}>
            Bir Mehto — flutter dev building fast offline readers, video players,
            and open-source software that doesn&rsquo;t feel bloated.
          </p>

          <div className="intro__links fade-in" style={{ animationDelay: '320ms' }}>
            <Link to="/projects" className="hero-pill-link" onClick={onTick}>
              all {PROJECTS.length} projects <ArrowRightIcon size={14} className="arr" />
            </Link>
            {CONTACT_LINKS.filter((l) => l.external).map((link) => (
              <a
                key={link.href}
                className="icon-label"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label.replace('https://', '').replace('www.', '').split('/')[0] === 'github.com'
                  ? 'github'
                  : link.label.includes('linkedin')
                    ? 'linkedin'
                    : 'x'}
                <ArrowUpRightIcon size={13} className="arr" />
              </a>
            ))}
            <button type="button" className="email-copy" onClick={onCopyEmail}>
              birmehto@gmail.com
            </button>
          </div>
        </div>

        <div className="hero-cinema__foot fade-in" style={{ animationDelay: '420ms' }}>
          <span className="art-hint">click anywhere for shockwave</span>
          <span className="scroll-cue">
            <i /> scroll
          </span>
        </div>
      </section>

      {/* Scroll-scrubbed ghost typography band */}
      <div className="ghost-band" aria-hidden="true">
        <div ref={ghostTrackRef} className="ghost-band__track">
          FLUTTER ✦ DART ✦ 120FPS ✦ OFFLINE-FIRST ✦ RUST FFI ✦ OPEN SOURCE ✦ FLUTTER ✦ DART ✦ 120FPS ✦
        </div>
      </div>

      {/* Featured 4 Image-Free Typographic Glass Cards */}
      <section id="projects" className="block block--glass" aria-labelledby="projects-heading">
        <div className="block__head">
          <h2 id="projects-heading">selected builds</h2>
          <Link to="/projects" className="see-all-link" onClick={onTick}>
            all {PROJECTS.length} <ArrowRightIcon size={13} className="arr" />
          </Link>
        </div>

        <div className="gallery">
          {FEATURED.map((project, idx) => (
            <ProjectCard
              key={project.id}
              ref={(el) => { cardRefs.current[idx] = el }}
              project={project}
              index={idx}
              className="card--scrub"
              onOpen={onOpenProject}
            />
          ))}
        </div>
      </section>

      {/* Expanded Categorized Stack Grid + Live Accent Switcher */}
      <section id="tools" className="block block--compact" aria-labelledby="stack-heading">
        <div className="block__head">
          <h2 id="stack-heading">stack</h2>
          <div className="accent-picker" role="group" aria-label="Pick accent color">
            {ACCENTS.map((hex) => (
              <button
                key={hex}
                type="button"
                className={`accent-swatch${hex === accent ? ' is-on' : ''}`}
                style={{ background: hex }}
                onClick={() => {
                  onChangeAccent(hex)
                  onTick()
                }}
                aria-label={`Set accent color ${hex}`}
              />
            ))}
          </div>
        </div>

        <div className="stack-grid">
          {SKILL_GROUPS.map((group, i) => (
            <div className="scard" key={group.category}>
              <div className="scard__head">
                <span className="scard__num tabular-nums">0{i + 1}</span>
                <h3>{group.category.toLowerCase()}</h3>
              </div>
              <div className="scard__pills">
                {group.items.map((item) => (
                  <span key={item} className="stack-chip">
                    <TechIcon name={item} size={13} />
                    <span>{item.toLowerCase()}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = window.localStorage.getItem('theme')
    return saved === 'light' || saved === 'dark' ? saved : 'dark'
  })
  const [accent, setAccent] = useState(() => {
    const saved = window.localStorage.getItem('accent')
    return saved && ACCENTS.includes(saved) ? saved : ACCENTS[0]
  })
  const [soundOn, setSoundOn] = useState(false)
  const [cmdOpen, setCmdOpen] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [vibeIndex, setVibeIndex] = useState(0)
  const [partyCount, setPartyCount] = useState(0)
  const [scrollPct, setScrollPct] = useState(0)
  const konamiRef = useRef<string[]>([])
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.style.setProperty('--acid', theme === 'dark' ? accent : '#141413')
    document.documentElement.style.setProperty('--accent-raw', accent)
    window.localStorage.setItem('accent', accent)

    const svgIcon = document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]')
    if (svgIcon) {
      const dotColor = theme === 'dark' ? accent : '#c8ff3d'
      const encoded = encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><rect x="2" y="2" width="60" height="60" rx="16" fill="#0C0C0D"/><rect x="2.75" y="2.75" width="58.5" height="58.5" rx="15.25" stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="1.5"/><text x="27" y="45" font-family="system-ui, -apple-system, sans-serif" font-size="36" font-weight="800" fill="#EDEDEB" text-anchor="middle">B</text><circle cx="47.5" cy="43.5" r="4.8" fill="${dotColor}"/></svg>`,
      )
      svgIcon.href = `data:image/svg+xml,${encoded}`
    }
  }, [accent, theme])

  useEffect(() => {
    const isProjects = pathname.startsWith('/projects')
    const title = isProjects
      ? 'projects — Bir Mehto'
      : 'Bir Mehto — apps & dev tools'
    const description = isProjects
      ? 'Browse all Flutter apps, open-source packages, and shipped client software built by Bir Mehto.'
      : 'Flutter developer building fast offline readers, video players, and open-source developer tools.'
    const canonicalUrl = isProjects
      ? 'https://birmehto.vercel.app/projects'
      : 'https://birmehto.vercel.app/'

    document.title = title

    const metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (metaDesc) metaDesc.content = description

    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]')
    if (ogTitle) ogTitle.content = title

    const ogDesc = document.querySelector<HTMLMetaElement>('meta[property="og:description"]')
    if (ogDesc) ogDesc.content = description

    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]')
    if (ogUrl) ogUrl.content = canonicalUrl

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonical) canonical.href = canonicalUrl
  }, [pathname])

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
        setScrollPct(Math.round(Math.min(1, Math.max(0, window.scrollY / max)) * 100))
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pathname])

  const tick = useCallback(() => playTick(soundOn), [soundOn])

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    window.setTimeout(() => setToast(null), 2100)
  }, [])

  const triggerParty = useCallback(() => {
    setPartyCount((c) => c + 1)
    playPop(soundOn)
    showToast('confetti unlocked ✨')
  }, [soundOn, showToast])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCmdOpen((prev) => !prev)
        return
      }
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return

      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      konamiRef.current = [...konamiRef.current, key].slice(-KONAMI.length)
      if (KONAMI.every((k, i) => konamiRef.current[i] === k)) {
        konamiRef.current = []
        triggerParty()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [triggerParty])

  const copyEmail = useCallback(async () => {
    playPop(soundOn)
    try {
      await navigator.clipboard.writeText('birmehto@gmail.com')
      showToast('copied · birmehto@gmail.com')
    } catch {
      showToast('birmehto@gmail.com')
    }
  }, [soundOn, showToast])

  const toggleTheme = useCallback((originX?: number, originY?: number) => {
    playTick(soundOn, theme === 'dark' ? 620 : 420)
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> }
    }

    if (!doc.startViewTransition || reduced) {
      setTheme(next)
      return
    }

    const x = originX ?? window.innerWidth - 40
    const y = originY ?? 38
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    )

    const transition = doc.startViewTransition(() => {
      document.documentElement.dataset.theme = next
      setTheme(next)
    })

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 520,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        )
      })
      .catch(() => {})
  }, [theme, soundOn])

  const selectedIndex = selectedId ? PROJECTS.findIndex((p) => p.id === selectedId) : -1
  const selectedProject = selectedIndex >= 0 ? PROJECTS[selectedIndex] : null

  const openProject = useCallback((project: Project) => {
    tick()
    setSelectedId(project.id)
  }, [tick])

  const openPrev = useCallback(() => {
    if (selectedIndex < 0) return
    tick()
    setSelectedId(PROJECTS[(selectedIndex - 1 + PROJECTS.length) % PROJECTS.length].id)
  }, [selectedIndex, tick])

  const openNext = useCallback(() => {
    if (selectedIndex < 0) return
    tick()
    setSelectedId(PROJECTS[(selectedIndex + 1) % PROJECTS.length].id)
  }, [selectedIndex, tick])

  return (
    <div id="top" className="app-root">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <ScrollManager />
      <Suspense fallback={null}>
        <ScrollScene3D theme={theme} accent={accent} active={isHome} />
      </Suspense>
      <ConfettiBurst trigger={partyCount} accent={accent} />

      {isHome && (
        <div className="depth-rail" aria-hidden="true">
          <div className="depth-rail__bar">
            <span style={{ transform: `scaleY(${scrollPct / 100})` }} />
          </div>
          <span className="depth-rail__pct tabular-nums">
            {String(scrollPct).padStart(2, '0')}
          </span>
        </div>
      )}

      <div className="page">
        <header className="topbar">
          <Link to="/" className="topbar__name" onClick={tick}>
            Bir<span className="acid-dot">.</span>
          </Link>
          <div className="topbar__actions">
            <Link
              to="/projects"
              className={`topbar__link${pathname.startsWith('/projects') ? ' is-current' : ''}`}
              onClick={tick}
            >
              work
            </Link>
            <button
              type="button"
              className="vibe-chip"
              onClick={() => { tick(); setVibeIndex((i) => (i + 1) % VIBES.length) }}
              title="Click to switch status"
            >
              <i />
              <span>{VIBES[vibeIndex]}</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => {
                const next = !soundOn
                setSoundOn(next)
                playPop(next)
              }}
              aria-label={soundOn ? 'Mute UI sounds' : 'Enable subtle UI sounds'}
              title={soundOn ? 'Sound on' : 'Sound off'}
            >
              {soundOn ? <VolumeOnIcon size={15} /> : <VolumeOffIcon size={15} />}
            </button>
            <button
              type="button"
              className="kbd-btn"
              onClick={() => { tick(); setCmdOpen(true) }}
              aria-label="Open command palette"
            >
              <SearchIcon size={13} />
              <span>search</span>
              <kbd>⌘K</kbd>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect()
                toggleTheme(r.left + r.width / 2, r.top + r.height / 2)
              }}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {theme === 'dark' ? <SunIcon size={15} /> : <MoonIcon size={15} />}
            </button>
          </div>
        </header>

        <Routes>
          <Route
            path="/"
            element={
              <HomeScreen
                accent={accent}
                onOpenProject={openProject}
                onCopyEmail={copyEmail}
                onChangeAccent={setAccent}
                onTick={tick}
              />
            }
          />
          <Route
            path="/projects"
            element={<ProjectsPage onOpenProject={openProject} onTick={tick} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <footer className="colophon">
          <span>© {new Date().getFullYear()} Bir Mehto</span>
          <div className="colophon__links">
            <Link to="/projects">projects</Link>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="icon-label">
              résumé <ArrowUpRightIcon size={12} />
            </a>
            <button type="button" onClick={() => setCmdOpen(true)}>
              ⌘K
            </button>
            <a href="#top" aria-label="Back to top" className="icon-label">
              <ArrowUpIcon size={13} />
            </a>
          </div>
        </footer>
      </div>

      <FloatingDock
        theme={theme}
        onOpenCmd={() => { tick(); setCmdOpen(true) }}
        onToggleTheme={toggleTheme}
        onCopyEmail={copyEmail}
      />

      <ProjectDrawer
        project={selectedProject}
        index={selectedIndex}
        total={PROJECTS.length}
        onClose={() => setSelectedId(null)}
        onPrev={openPrev}
        onNext={openNext}
      />

      <CommandPalette
        open={cmdOpen}
        theme={theme}
        onClose={() => setCmdOpen(false)}
        onSelectProject={openProject}
        onNavigateProjects={() => navigate('/projects')}
        onToggleTheme={() => toggleTheme()}
        onCopyEmail={copyEmail}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  )
}
