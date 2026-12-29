import { Component, type ErrorInfo, type ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unhandled error:', error, info.componentStack)
  }

  private handleReload = () => {
    window.location.href = '/'
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-state">
          <small>Error</small>
          <h1>
            Something went wrong<em>.</em>
          </h1>
          <p>An unexpected error occurred. Reload the page to try again.</p>
          <button type="button" className="cta" onClick={this.handleReload}>
            Reload page ↻
          </button>
        </main>
      )
    }

    return this.props.children
  }
}
