import Reveal, { staggerIndex } from './Reveal'
import { competencies } from '../data'

// Skills are grouped by how I use them rather than drawn as percentage bars:
// every bar sat between 80% and 96%, which read as one identical block and
// claimed a precision nobody can check. The tiers come from the same levels.
const TIERS = [
  { label: 'Lead with', lead: true, test: (level) => level >= 90 },
  { label: 'Ship with', test: (level) => level >= 85 && level < 90 },
  { label: 'Also use', test: (level) => level < 85 },
]

function CompetencyCard({ cat, i }) {
  return (
    <Reveal className="comp" i={i}>
      <div className="comp__head">
        <span className="comp__no">{cat.no}</span>
        <h3 className="comp__name">{cat.name}</h3>
      </div>
      {TIERS.map((tier) => {
        const skills = cat.skills.filter((skill) => tier.test(skill.level))
        if (!skills.length) return null
        return (
          <div className={`tier${tier.lead ? ' tier--lead' : ''}`} key={tier.label}>
            <div className="tier__label">{tier.label}</div>
            <ul className="tier__list">
              {skills.map((skill) => (
                <li key={skill.name} className="tier__chip">
                  {skill.name}
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </Reveal>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <Reveal className="section__head">
        <div className="kicker">05 — Stack &amp; depth</div>
        <h2 className="section__title">
          Deep across the modern PHP &amp; JavaScript stacks.
        </h2>
      </Reveal>
      <div className="skills-grid">
        {competencies.map((cat, n) => (
          <CompetencyCard key={cat.name} cat={cat} i={staggerIndex(n, 2)} />
        ))}
      </div>
    </section>
  )
}
