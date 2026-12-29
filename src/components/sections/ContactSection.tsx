import { useState } from 'react'
import { useForm } from '@formspree/react'
import { CONTACT_LINKS } from '../../data/content'
import { useScrollReveal } from '../../hooks/useScrollReveal'

const EMAIL_ADDRESS = 'birmehto@gmail.com'

export function ContactSection() {
  const [state, handleSubmit] = useForm('mkolgkpb')
  const [copied, setCopied] = useState(false)
  const { ref, revealed } = useScrollReveal<HTMLElement>()

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section
      id="contact"
      ref={ref}
      className={`grid reveal-section${revealed ? ' is-revealed' : ''}`}
    >
      <div>
        <small>Contact</small>
        <h2>
          Let&rsquo;s talk<em>.</em>
        </h2>
        <div className="social-list">
          {CONTACT_LINKS.map((link) => {
            const isEmail = link.href.startsWith('mailto:')
            return (
              <div className="social-row" key={link.href}>
                <a
                  className="social inline-link"
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                >
                  {link.label} <span className="arrow">↗</span>
                </a>
                {isEmail && (
                  <button
                    type="button"
                    className={`copy-chip${copied ? ' is-copied' : ''}`}
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                  >
                    {copied ? 'Copied ✓' : 'Copy'}
                  </button>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {state.succeeded ? (
        <div className="form-success" role="status">
          <small>Message sent</small>
          <h3>
            Thanks for reaching out<em>.</em>
          </h3>
          <p>Your message is on its way. I&rsquo;ll get back to you soon.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <label>
            Name
            <input required name="name" autoComplete="name" placeholder="Your name" />
          </label>
          <label>
            Email
            <input
              required
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
            />
          </label>
          <label>
            Message
            <textarea
              required
              name="message"
              rows={4}
              placeholder="Tell me about your project or role..."
            />
          </label>

          {state.errors && (
            <p className="form-error" role="alert">
              Couldn&rsquo;t send your message. Please try again or email me directly.
            </p>
          )}

          <button type="submit" disabled={state.submitting} className="cta">
            {state.submitting ? 'Sending…' : 'Send message'}
            {!state.submitting && <span className="arrow"> ↗</span>}
          </button>
        </form>
      )}
    </section>
  )
}
