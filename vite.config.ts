import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { JOURNAL } from './src/data/journal'
import { PROJECTS } from './src/data/projects'
import { RESEARCH } from './src/data/research'

function spaFallback() {
  return {
    name: 'spa-fallback-404',
    closeBundle() {
      // A root 404.html makes Cloudflare Pages return HTTP 404 for unmatched
      // paths and disables the SPA index.html fallback. Client routes use
      // public/_redirects instead.

      const origin = (process.env.VITE_SITE_URL || '').replace(/\/$/, '')
      if (!origin) return

      const paths = [
        '/',
        '/projects',
        ...PROJECTS.map((project) => `/projects/${project.slug}`),
        '/visual',
        '/research',
        ...RESEARCH.map((article) => `/research/${article.slug}`),
        '/journal',
        ...JOURNAL.map((article) => `/journal/${article.slug}`),
        '/about',
        '/history',
      ]
      const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join('\n')}
</urlset>
`
      writeFileSync(resolve('dist', 'sitemap.xml'), xml)
      writeFileSync(
        resolve('dist', 'robots.txt'),
        `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,
      )
    },
  }
}

export default defineConfig({
  plugins: [react(), spaFallback()],
  base: process.env.VITE_BASE || '/',
  build: {
    sourcemap: false,
    assetsInlineLimit: 4096,
    modulePreload: {
      resolveDependencies(filename, deps) {
        return deps.filter(
          (dep) => !dep.includes('three') && !dep.includes('r3f') && !dep.includes('GeometryScene'),
        )
      },
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three'
          if (id.includes('node_modules/@react-three')) return 'r3f'
          if (id.includes('node_modules/gsap')) return 'gsap'
          if (id.includes('node_modules/lenis')) return 'lenis'
        },
      },
    },
  },
})
