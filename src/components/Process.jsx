import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'
import { process } from '../data'

// How far the rail has drawn, 0..1, from where the block sits in the viewport:
// it starts as the rail crosses 85% of the way down the screen and is complete
// by the time it reaches 35%, so the line is drawn by your scrolling.
function railProgress(el) {
  const vh = window.innerHeight
  const top = el.getBoundingClientRect().top
  return Math.min(1, Math.max(0, (vh * 0.85 - top) / (vh * 0.5)))
}

export default function Process() {
  const ref = useRef(null)
  // Steps reached so far. Only this (not the raw progress) is React state, so
  // scrolling re-renders at most once per step.
  const [reached, setReached] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--p', 1)
      setReached(process.length)
      return
    }

    let raf = 0
    const update = () => {
      raf = 0
      const p = railProgress(el)
      el.style.setProperty('--p', p.toFixed(4))
      // Node i sits at i/n along the rail; it lights as the line passes it.
      setReached(p <= 0 ? 0 : Math.min(process.length, Math.floor(p * process.length + 0.02) + 1))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section id="process" className="section">
      <Reveal className="section__head">
        <div className="kicker">02 — How we'll work</div>
        <h2 className="section__title">From ambiguity to a system you can trust.</h2>
      </Reveal>
      <div className="process" ref={ref}>
        <div className="process__rail" aria-hidden="true">
          {process.map((step, i) => (
            <span
              className={`process__node${i < reached ? ' is-on' : ''}`}
              key={step.no}
              style={{ left: `${i * 25}%` }}
            />
          ))}
        </div>
        <div className="process-grid">
          {process.map((step, i) => (
            <Reveal key={step.no} className={`step-cell${i < reached ? ' is-on' : ''}`} i={i}>
              <div className="step-cell__no">{step.no}</div>
              <h3 className="step-cell__title">{step.title}</h3>
              <p className="step-cell__desc">{step.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
