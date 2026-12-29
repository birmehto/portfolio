import { Link } from 'react-router'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function NotFoundPage() {
  useDocumentTitle('404 | Bir Mehto')

  return (
    <main className="not-found">
      <small>404</small>
      <h1>
        Page not found<em>.</em>
      </h1>
      <p>The page you&rsquo;re looking for doesn&rsquo;t exist or has been moved.</p>
      <Link className="cta" to="/">
        Back home ↗
      </Link>
    </main>
  )
}
