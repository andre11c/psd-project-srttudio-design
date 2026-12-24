import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import {
  crawlPaths,
  injectHtmlHead,
  PUBLIC_ORIGIN,
  resolveMeta,
  robotsTxt,
  sitemapXml,
} from './src/lib/seo'

function siteDocuments() {
  return {
    name: 'site-documents',
    apply: 'build' as const,
    closeBundle() {
      const env = loadEnv('production', process.cwd(), '')
      const origin = (env.VITE_SITE_URL || PUBLIC_ORIGIN).replace(/\/$/, '')
      const dist = resolve('dist')
      const shell = readFileSync(resolve(dist, 'index.html'), 'utf8')

      writeFileSync(resolve(dist, 'sitemap.xml'), sitemapXml(origin))
      writeFileSync(resolve(dist, 'robots.txt'), robotsTxt(origin))

      for (const path of crawlPaths()) {
        const html = injectHtmlHead(shell, resolveMeta(path), origin)
        if (path === '/') {
          writeFileSync(resolve(dist, 'index.html'), html)
          continue
        }
        const file = resolve(dist, path.slice(1), 'index.html')
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, html)
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), siteDocuments()],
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
