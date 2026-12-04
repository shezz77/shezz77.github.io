import Reveal, { staggerIndex } from './Reveal'
import EngCard from './EngCard'
import { engagements } from '../data'

// A full-bleed dark band: the one section that breaks the cream page rhythm.
export default function Work() {
  return (
    <section id="work" className="band band--dark">
      <div className="section">
        <Reveal className="section__head">
          <div className="kicker">03 — Selected engagements</div>
          <h2 className="section__title">Products I've architected and shipped.</h2>
        </Reveal>
        <div className="work-grid">
          {engagements.map((eng, n) => (
            <EngCard key={eng.client} eng={eng} i={staggerIndex(n, 2)} />
          ))}
        </div>
      </div>
    </section>
  )
}
