import Reveal from './Reveal'

// The three newest field notes. __LATEST_NOTES__ is filled in at build time
// by vite.config.js from blog/posts.js, so the home page carries three small
// records instead of the whole blog.
const notes = __LATEST_NOTES__

export default function Notes() {
  if (!notes.length) return null

  return (
    <section id="notes" className="section">
      <Reveal className="section__head section__head--row">
        <div>
          <div className="kicker">07 — Field notes</div>
          <h2 className="section__title">Latest from the blog.</h2>
        </div>
        <a href="/blog/" className="notes__all">
          All {__NOTE_COUNT__} notes <span className="arr" aria-hidden="true">→</span>
        </a>
      </Reveal>
      <div className="notes-grid">
        {notes.map((note, n) => (
          <Reveal as="a" key={note.slug} href={`/blog/${note.slug}/`} className="note-card" i={n}>
            <div className="note-card__meta">
              <span className="note-card__cat">{note.cat}</span>
              <span>
                {note.date} · {note.minutes} min
              </span>
            </div>
            <h3 className="note-card__title">{note.title}</h3>
            <p className="note-card__excerpt">{note.excerpt}</p>
            <span className="note-card__more">
              Read the note <span className="arr" aria-hidden="true">→</span>
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
