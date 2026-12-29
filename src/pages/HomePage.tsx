import { EmblemCanvas } from '../components/sections/EmblemCanvas'
import { Marquee } from '../components/sections/Marquee'
import { ProjectGallery } from '../components/sections/ProjectGallery'
import { ContactSection } from '../components/sections/ContactSection'
import { Magnetic } from '../components/ui/Magnetic'
import { SKILL_GROUPS } from '../data/content'
import { useCountUp } from '../hooks/useCountUp'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function HomePage() {
  useDocumentTitle('Bir Mehto | Flutter Developer')
  const aboutReveal = useScrollReveal<HTMLElement>()
  const skillsReveal = useScrollReveal<HTMLElement>()

  const appsCount = useCountUp(16, aboutReveal.revealed, 900)
  const yearsCount = useCountUp(3, aboutReveal.revealed, 750)
  const clientsCount = useCountUp(8, aboutReveal.revealed, 850)

  return (
    <main>
      <section className="hero" aria-label="Introduction">
        <div className="hero__content">
          <small className="status-badge hero-enter" style={{ animationDelay: '40ms' }}>
            <span className="status-dot" aria-hidden="true" />
            Available for work
          </small>

          <h1 className="hero-title">
            <span className="mask-line">
              <span className="mask-line__inner" style={{ animationDelay: '90ms' }}>
                Bir
              </span>
            </span>{' '}
            <span className="mask-line">
              <span className="mask-line__inner" style={{ animationDelay: '170ms' }}>
                Mehto<em className="accent-shimmer">.</em>
              </span>
            </span>
          </h1>

          <h3 className="hero-enter" style={{ animationDelay: '240ms' }}>
            Flutter Developer
          </h3>

          <p className="hero-enter" style={{ animationDelay: '300ms' }}>
            I build mobile and TV apps in Ahmedabad, India. My work spans offline
            readers, video players and tools for Flutter developers.
          </p>

          <div className="links hero-enter" style={{ animationDelay: '360ms' }}>
            <Magnetic>
              <a className="cta" href="#work">
                View work <span className="arrow-down">↓</span>
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <a
                className="inline-link"
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Résumé <span className="arrow">↗</span>
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="hero-emblem-enter">
          <EmblemCanvas />
        </div>
      </section>

      <Marquee />

      <ProjectGallery />

      <section
        id="about"
        ref={aboutReveal.ref}
        className={`grid reveal-section${aboutReveal.revealed ? ' is-revealed' : ''}`}
      >
        <h2>
          About me<em className="accent-shimmer">.</em>
        </h2>
        <div className="about__body">
          <p>
            I&rsquo;ve spent 3+ years building Flutter products for eight clients,
            from solar pump monitoring to restaurant displays. I work across the
            whole app, from the first screen and API integration to store releases.
          </p>
          <p>
            Outside client work, I maintain open-source apps and packages,
            including Freedium and DropX.
          </p>
          <div className="stats-strip tabular-nums">
            <div>
              <strong>{appsCount}+</strong>
              <span>apps shipped</span>
            </div>
            <div>
              <strong>{yearsCount}+</strong>
              <span>years Flutter</span>
            </div>
            <div>
              <strong>{clientsCount}</strong>
              <span>clients served</span>
            </div>
          </div>
        </div>
      </section>

      <section
        id="skills"
        ref={skillsReveal.ref}
        className={`reveal-section${skillsReveal.revealed ? ' is-revealed' : ''}`}
      >
        <h2>
          Toolkit<em className="accent-shimmer">.</em>
        </h2>
        {SKILL_GROUPS.map((group) => (
          <div className="skill" key={group.category}>
            <h3>{group.category}</h3>
            <ul className="skill-pills" aria-label={group.category}>
              {group.items.map((item, idx) => (
                <li
                  key={item}
                  className="skill-pill"
                  style={{ transitionDelay: `${idx * 25}ms` }}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <ContactSection />
    </main>
  )
}
