import { useWeaveMesh } from '../hooks/useWeaveMesh'
import Terminal from './Terminal'
import { heroTokens } from '../data'

export default function Hero() {
  const canvasRef = useWeaveMesh()

  return (
    <header id="top" className="hero">
      <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />

      {heroTokens.map((tok) => (
        <div
          key={tok.label}
          className={`hero__token${tok.tone === 'rust' ? ' hero__token--rust' : ''}`}
          aria-hidden="true"
          style={{
            top: tok.top,
            bottom: tok.bottom,
            left: tok.left,
            '--dur': tok.dur,
            '--delay': tok.delay,
          }}
        >
          {tok.label}
        </div>
      ))}

      <div className="hero__inner">
        <div className="hero__meta">
          <span>[ Software Architect / Engineering Manager ]</span>
          <span>Est. 2017 — 8+ yrs</span>
        </div>

        <div className="hero__grid">
          <div>
            <a href="#book" className="hero__chip">
              <span className="hero__chip-tag">New book</span>
              Build an IT Company with AI Agents
              <span className="arr" aria-hidden="true">→</span>
            </a>
            {/* Each line sits in its own clipping mask and rises into it on
                load. The label keeps the heading one sentence for screen
                readers, whatever the markup does. */}
            <h1 className="hero__title" aria-label="Architecture that scales.">
              <span className="hero__line">
                <span className="hero__line-in">Architecture</span>
              </span>
              <span className="hero__line">
                <span className="hero__line-in" style={{ '--i': 1 }}>
                  that <span className="accent">scales.</span>
                </span>
              </span>
            </h1>
            <p className="hero__lead">
              Event-driven microservices, hardened pipelines, and the engineering leadership to
              ship them. Fractional, principal-level, remote-first — 8+ years turning ambiguous
              requirements into resilient product.
            </p>
            <div className="hero__actions">
              <a href="#contact" className="btn-primary">
                Book a free call <span className="arr" aria-hidden="true">→</span>
              </a>
              <a href="#work" className="btn-ghost">
                Selected work
              </a>
            </div>
            <div className="hero__badges">
              <span className="hero__badge">
                <span className="dot" />
                available for new engagements
              </span>
              <span className="resume-dl">
                Résumé:
                <a href="/Shehzad_Aslam_Software_Architect_Resume.pdf" download>
                  PDF
                </a>
                ·
                <a href="/Shehzad_Aslam_Software_Architect_Resume.docx" download>
                  DOCX
                </a>
              </span>
              <span>Lahore, PK · remote — global</span>
            </div>
          </div>

          <Terminal />
        </div>
      </div>

      <div className="scroll-hint" aria-hidden="true">
        <span>Scroll</span>
        <span className="scroll-hint__dot" />
      </div>
    </header>
  )
}
