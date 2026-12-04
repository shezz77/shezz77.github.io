import { useEffect, useState } from 'react'
import { useScrollNav } from '../hooks/useScrollNav'
import { useScrollSpy } from '../hooks/useScrollSpy'

// Every section in document order — useScrollSpy picks the last one scrolled
// past. Sections without a nav link (skills, why, notes, contact) still belong
// here: leave one out and the link before it stays lit all the way through it.
const SECTIONS = ['services', 'process', 'work', 'book', 'skills', 'why', 'notes', 'scope', 'contact']

// In page order, so the active underline moves left to right as you scroll.
// `id` marks an in-page section the scroll-spy can light up.
const LINKS = [
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Process', href: '#process', id: 'process' },
  { label: 'Work', href: '#work', id: 'work' },
  { label: 'Book', href: '#book', id: 'book' },
  { label: 'Scope it', href: '#scope', id: 'scope' },
  { label: 'Now', href: '/now/' },
  { label: 'Blog', href: '/blog/' },
]

export default function Navbar() {
  const scrolled = useScrollNav()
  const active = useScrollSpy(SECTIONS)
  const [open, setOpen] = useState(false)

  // The phone menu closes on Escape and whenever the layout grows past it.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const wide = window.matchMedia('(min-width: 721px)')
    const onWide = () => wide.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  const linkClass = (id) => `nav__link nav__link--page${id && active === id ? ' is-active' : ''}`
  const classes = ['nav', scrolled || open ? 'nav--scrolled' : '', open ? 'nav--open' : '']
    .filter(Boolean)
    .join(' ')

  return (
    <nav className={classes}>
      <a href="#top" className="nav__brand" onClick={() => setOpen(false)}>
        Shehzad Aslam
      </a>
      <div className="nav__links">
        {LINKS.map((link) => (
          <a key={link.href} href={link.href} className={linkClass(link.id)}>
            {link.label}
          </a>
        ))}
        <a href="#contact" className="nav__cta" onClick={() => setOpen(false)}>
          Book a call
        </a>
        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="nav__toggle-bars" aria-hidden="true" />
        </button>
      </div>

      {/* Phone menu: the same links as a drop-down sheet under the bar. */}
      <div id="nav-menu" className="nav__menu" hidden={!open}>
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={`nav__menu-link${link.id && active === link.id ? ' is-active' : ''}`}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
