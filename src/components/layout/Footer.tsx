import { useLocalTime } from '../../hooks/useLocalTime'

export function Footer() {
  const currentYear = new Date().getFullYear()
  const localTime = useLocalTime()

  return (
    <footer className="site-footer">
      <div className="footer-meta">
        <span>© {currentYear} Bir Mehto</span>
        <span className="footer-sep" aria-hidden="true">·</span>
        <span className="footer-clock">Ahmedabad, IN · {localTime} IST</span>
      </div>
      <a className="back-to-top" href="#top">
        Back to top <span className="arrow-up">↑</span>
      </a>
    </footer>
  )
}
