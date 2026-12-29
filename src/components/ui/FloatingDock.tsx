import { useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { Link } from 'react-router'
import {
  GitHubIcon,
  GridIcon,
  HomeIcon,
  LayersIcon,
  MailIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
} from './Icons'

interface FloatingDockProps {
  theme: 'dark' | 'light'
  onOpenCmd: () => void
  onToggleTheme: (x: number, y: number) => void
  onCopyEmail: () => void
}

interface DockItem {
  id: string
  label: string
  icon: ReactNode
  to?: string
  href?: string
  external?: boolean
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
}

export function FloatingDock({
  theme,
  onOpenCmd,
  onToggleTheme,
  onCopyEmail,
}: FloatingDockProps) {
  const dockRef = useRef<HTMLDivElement>(null)
  const [cursorX, setCursorX] = useState<number | null>(null)

  const items: DockItem[] = [
    { id: 'home', label: 'Home', icon: <HomeIcon size={16} />, to: '/' },
    { id: 'projects', label: 'All Projects', icon: <GridIcon size={16} />, to: '/projects' },
    { id: 'tools', label: 'Stack', icon: <LayersIcon size={16} />, to: '/#tools' },
    { id: 'cmd', label: 'Search', icon: <SearchIcon size={16} />, onClick: () => onOpenCmd() },
    { id: 'mail', label: 'Email', icon: <MailIcon size={16} />, onClick: () => onCopyEmail() },
    {
      id: 'github',
      label: 'GitHub',
      icon: <GitHubIcon size={16} />,
      href: 'https://github.com/birmehto',
      external: true,
    },
    {
      id: 'theme',
      label: theme === 'dark' ? 'Light' : 'Dark',
      icon: theme === 'dark' ? <SunIcon size={16} /> : <MoonIcon size={16} />,
      onClick: (e) => {
        const r = e.currentTarget.getBoundingClientRect()
        onToggleTheme(r.left + r.width / 2, r.top + r.height / 2)
      },
    },
  ]

  const getScale = (index: number) => {
    if (cursorX === null || !dockRef.current) return 1
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 1
    const el = dockRef.current.children[index] as HTMLElement | undefined
    if (!el) return 1
    const rect = el.getBoundingClientRect()
    const center = rect.left + rect.width / 2
    const dist = Math.abs(cursorX - center)
    const sigma = 68
    return 1 + 0.38 * Math.exp(-(dist * dist) / (2 * sigma * sigma))
  }

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    setCursorX(e.clientX)
  }

  return (
    <nav
      aria-label="Quick dock"
      className="dock-wrap"
      onPointerMove={handleMove}
      onPointerLeave={() => setCursorX(null)}
    >
      <div className="dock" ref={dockRef}>
        {items.map((item, i) => {
          const scale = getScale(i)
          const lift = (scale - 1) * -18
          const style = {
            transform: `translate3d(0, ${lift.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
          }

          if (item.to) {
            return (
              <Link
                key={item.id}
                to={item.to}
                className="dock__item"
                style={style}
                aria-label={item.label}
              >
                <span className="dock__icon">{item.icon}</span>
                <span className="dock__tip">{item.label}</span>
              </Link>
            )
          }

          if (item.href) {
            return (
              <a
                key={item.id}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="dock__item"
                style={style}
                aria-label={item.label}
              >
                <span className="dock__icon">{item.icon}</span>
                <span className="dock__tip">{item.label}</span>
              </a>
            )
          }

          return (
            <button
              key={item.id}
              type="button"
              className="dock__item"
              style={style}
              onClick={item.onClick}
              aria-label={item.label}
            >
              <span className="dock__icon">{item.icon}</span>
              <span className="dock__tip">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
