import { useRef } from 'react'
import { useInView } from '../hooks/useInView'

// A single engagement card with a cursor-following amber spotlight. It lifts
// slightly on hover (CSS) but does not tilt: the cards are not links, and a
// 3D tilt promised a click that went nowhere. Reveal-on-scroll is inlined
// (rather than via <Reveal>) so the same DOM node carries both the
// intersection ref and the pointer handler.
export default function EngCard({ eng, i = 0 }) {
  const [inViewRef, inView] = useInView()
  const cardRef = useRef(null)

  const setRef = (node) => {
    cardRef.current = node
    inViewRef.current = node
  }

  const onMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`)
    el.style.setProperty('--my', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`)
  }

  return (
    <div
      ref={setRef}
      className={`reveal eng-card${inView ? ' is-visible' : ''}`}
      style={i ? { '--i': i } : undefined}
      onMouseMove={onMove}
    >
      <span className="eng-card__glow" aria-hidden="true" />
      <span className="eng-card__ring" aria-hidden="true" />
      <div className="eng-card__top">
        <span className="eng-card__client">{eng.client}</span>
        <span className="eng-card__role">{eng.role}</span>
      </div>
      <h3 className="eng-card__title">{eng.title}</h3>
      <p className="eng-card__desc">{eng.desc}</p>
      <div className="eng-card__tags">
        {eng.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}
