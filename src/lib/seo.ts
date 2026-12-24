import { CHANNEL_LIST, site } from '../data/site'
import { getProject, PROJECTS } from '../data/projects'
import { getJournal, JOURNAL } from '../data/journal'
import { getResearch, RESEARCH } from '../data/research'

export const PUBLIC_ORIGIN = 'https://project-studio-design.pages.dev'
export const OG_IMAGE_PATH = '/brand/mark-dark.png'

export function siteOrigin() {
  const fromEnv = import.meta.env.VITE_SITE_URL?.replace(/\/$/, '')
  if (fromEnv) return fromEnv
  if (typeof window !== 'undefined' && window.location.origin) return window.location.origin
  return PUBLIC_ORIGIN
}

export type PageMeta = {
  title: string
  description: string
  path: string
}

const defaults: PageMeta = {
  title: `${site.name} — ${site.tagline.replace(/\.$/, '')}`,
  description: site.description,
  path: '/',
}

function isArticlePath(path: string) {
  return path.startsWith('/journal/') || path.startsWith('/research/')
}

export function canonicalUrl(origin: string, path: string) {
  const base = origin.replace(/\/$/, '')
  if (!path || path === '/') return `${base}/`
  return `${base}${path}`
}

export function ogImageUrl(origin: string) {
  return `${origin.replace(/\/$/, '')}${OG_IMAGE_PATH}`
}

export function crawlPaths() {
  return [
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
}

export function resolveMeta(pathname: string): PageMeta {
  const path = pathname.replace(/\/$/, '') || '/'
  if (path === '/') return { ...defaults, path: '/' }
  if (path === '/projects') {
    return {
      title: `Проекты — ${site.name}`,
      description:
        'Собственные разработки, фирменная система и цифровые объекты Project Studio Design. Не клиентское портфолио.',
      path,
    }
  }
  if (path.startsWith('/projects/')) {
    const project = getProject(path.slice('/projects/'.length))
    if (project) {
      return { title: `${project.title} — ${site.name}`, description: project.summary, path }
    }
  }
  if (path === '/visual') {
    return {
      title: `Графика — ${site.name}`,
      description:
        'Графические пластины и композиционные исследования фирменного модуля Project Studio Design.',
      path,
    }
  }
  if (path === '/research') {
    return {
      title: `Исследования — ${site.name}`,
      description:
        'Исследования технологий, искусственного интеллекта и методов сборки цифрового пространства.',
      path,
    }
  }
  if (path.startsWith('/research/')) {
    const article = getResearch(path.slice('/research/'.length))
    if (article) {
      return { title: `${article.title} — ${site.name}`, description: article.dek, path }
    }
  }
  if (path === '/journal') {
    return {
      title: `Журнал — ${site.name}`,
      description: 'Заметки проекта и публикации на VC.ru. Каталог только с подтверждёнными источниками.',
      path,
    }
  }
  if (path.startsWith('/journal/')) {
    const article = getJournal(path.slice('/journal/'.length))
    if (article) {
      return { title: `${article.title} — ${site.name}`, description: article.dek, path }
    }
  }
  if (path === '/about') {
    return {
      title: `О проекте — ${site.name}`,
      description: `История Project Studio Design, основатель Андрей Кадыров. Основан ${site.founded}.`,
      path,
    }
  }
  if (path === '/history') {
    return {
      title: `История проекта — ${site.name}`,
      description:
        'От визуальных экспериментов к пространству дизайна, технологий и идей. История и траектория развития Project Studio Design без вымышленной легенды.',
      path,
    }
  }
  return {
    title: `Страница не найдена — ${site.name}`,
    description: site.description,
    path,
  }
}

function escapeAttr(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

export function jsonLdFor(pathname: string, origin: string) {
  const meta = resolveMeta(pathname)
  const url = canonicalUrl(origin, meta.path)
  const image = ogImageUrl(origin)
  const orgId = `${origin.replace(/\/$/, '')}/#organization`
  const siteId = `${origin.replace(/\/$/, '')}/#website`

  const organization = {
    '@type': 'Organization',
    '@id': orgId,
    name: site.name,
    alternateName: site.short,
    description: site.description,
    url: `${origin.replace(/\/$/, '')}/`,
    image,
    email: site.email,
    foundingDate: '2026-09',
    founder: { '@type': 'Person', name: 'Андрей Кадыров' },
    sameAs: CHANNEL_LIST.map((channel) => channel.url),
  }

  const website = {
    '@type': 'WebSite',
    '@id': siteId,
    name: site.name,
    url: `${origin.replace(/\/$/, '')}/`,
    inLanguage: 'ru',
    publisher: { '@id': orgId },
  }

  const webpage = {
    '@type': meta.path === '/about' || meta.path === '/history' ? 'AboutPage' : 'WebPage',
    '@id': url,
    url,
    name: meta.title,
    description: meta.description,
    inLanguage: 'ru',
    isPartOf: { '@id': siteId },
    about: { '@id': orgId },
  }

  const graph: Record<string, unknown>[] = [organization, website, webpage]

  if (meta.path.startsWith('/journal/') || meta.path.startsWith('/research/')) {
    const slug = meta.path.split('/').pop() || ''
    const article = meta.path.startsWith('/research/') ? getResearch(slug) : getJournal(slug)
    if (article) {
      graph.push({
        '@type': 'Article',
        headline: article.title,
        description: article.dek,
        datePublished: article.date,
        inLanguage: 'ru',
        url,
        author: { '@type': 'Person', name: 'Андрей Кадыров' },
        publisher: { '@id': orgId },
        mainEntityOfPage: { '@id': url },
      })
    }
  }

  return { '@context': 'https://schema.org', '@graph': graph }
}

export function upsertJsonLd(data: unknown) {
  if (typeof document === 'undefined') return
  let el = document.head.querySelector('script[type="application/ld+json"]') as HTMLScriptElement | null
  if (!el) {
    el = document.createElement('script')
    el.type = 'application/ld+json'
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}

function upsertMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`${selector}`) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function applyMeta(meta: PageMeta) {
  const origin = siteOrigin()
  const url = canonicalUrl(origin, meta.path)
  const image = ogImageUrl(origin)

  document.title = meta.title
  upsertMeta('meta[name="description"]', 'name', 'description', meta.description)
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', meta.title)
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', meta.description)
  upsertMeta('meta[property="og:type"]', 'property', 'og:type', isArticlePath(meta.path) ? 'article' : 'website')
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', url)
  upsertMeta('meta[property="og:image"]', 'property', 'og:image', image)
  upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', 'ru_RU')
  upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary')
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title)
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description)
  upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', image)

  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    document.head.appendChild(link)
  }
  link.href = url
}

function replaceOnce(html: string, pattern: RegExp, tag: string) {
  if (pattern.test(html)) return html.replace(pattern, tag)
  return html.replace('</head>', `    ${tag}\n  </head>`)
}

function metaTag(attr: 'name' | 'property', key: string, content: string) {
  return `<meta ${attr}="${key}" content="${escapeAttr(content)}" />`
}

export function injectHtmlHead(html: string, meta: PageMeta, origin: string) {
  const url = canonicalUrl(origin, meta.path)
  const image = ogImageUrl(origin)
  const json = JSON.stringify(jsonLdFor(meta.path, origin))

  let next = html
  next = replaceOnce(next, /<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(meta.title)}</title>`)
  next = replaceOnce(next, /<meta[^>]*name="description"[^>]*>/, metaTag('name', 'description', meta.description))
  next = replaceOnce(next, /<meta[^>]*property="og:title"[^>]*>/, metaTag('property', 'og:title', meta.title))
  next = replaceOnce(
    next,
    /<meta[^>]*property="og:description"[^>]*>/,
    metaTag('property', 'og:description', meta.description),
  )
  next = replaceOnce(
    next,
    /<meta[^>]*property="og:type"[^>]*>/,
    metaTag('property', 'og:type', isArticlePath(meta.path) ? 'article' : 'website'),
  )
  next = replaceOnce(next, /<meta[^>]*property="og:url"[^>]*>/, metaTag('property', 'og:url', url))
  next = replaceOnce(next, /<meta[^>]*property="og:image"[^>]*>/, metaTag('property', 'og:image', image))
  next = replaceOnce(next, /<meta[^>]*name="twitter:title"[^>]*>/, metaTag('name', 'twitter:title', meta.title))
  next = replaceOnce(
    next,
    /<meta[^>]*name="twitter:description"[^>]*>/,
    metaTag('name', 'twitter:description', meta.description),
  )
  next = replaceOnce(next, /<meta[^>]*name="twitter:image"[^>]*>/, metaTag('name', 'twitter:image', image))
  next = replaceOnce(next, /<link[^>]*rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`)
  next = next.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\n?/g, '')
  next = next.replace('</head>', `    <script type="application/ld+json">${json}</script>\n  </head>`)
  return next
}

export function sitemapXml(origin: string) {
  const base = origin.replace(/\/$/, '')
  const urls = crawlPaths()
    .map((path) => `  <url><loc>${canonicalUrl(base, path)}</loc></url>`)
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
}

export function robotsTxt(origin: string) {
  return `User-agent: *\nAllow: /\nSitemap: ${origin.replace(/\/$/, '')}/sitemap.xml\n`
}
