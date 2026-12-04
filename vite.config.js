import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { POSTS } from './blog/posts.js'

// The home page shows the three newest notes. Only these few fields are
// inlined, so the bundle does not carry every post's body.
const latestNotes = POSTS.slice(0, 3).map(({ slug, cat, date, minutes, title, excerpt }) => ({
  slug,
  cat,
  date,
  minutes,
  title,
  excerpt,
}))

// User/organization GitHub Pages site (shezz77.github.io) is served from the
// domain root, so the base path stays '/'.
export default defineConfig({
  base: '/',
  plugins: [react()],
  define: {
    __LATEST_NOTES__: JSON.stringify(latestNotes),
    __NOTE_COUNT__: JSON.stringify(POSTS.length),
  },
})
