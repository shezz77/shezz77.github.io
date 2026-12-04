import { useInView } from '../hooks/useInView'

// Wraps content in the scroll-reveal animation. Renders as a <div> by default;
// pass `as` to use another element/tag. `i` is the item's place in a stagger:
// each step holds the reveal back a little longer (see .reveal in index.css).
export default function Reveal({ as: Tag = 'div', className = '', style, i = 0, children, ...rest }) {
  const [ref, inView] = useInView()
  const classes = ['reveal', inView ? 'is-visible' : '', className].filter(Boolean).join(' ')

  return (
    <Tag ref={ref} className={classes} style={i ? { '--i': i, ...style } : style} {...rest}>
      {children}
    </Tag>
  )
}

// Stagger position for item `index` of a grid `cols` wide: a diagonal wave, so
// a row that scrolls in on its own never waits on the rows above it.
export const staggerIndex = (index, cols) => (index % cols) + Math.floor(index / cols)
