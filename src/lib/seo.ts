import { site } from '../data/site'
import { getProject } from '../data/projects'
import { getJournal } from '../data/journal'
import { getResearch } from '../data/research'

export function siteOrigin() {
  const fromEnv = import.meta.env.VITE_SITE_URL?.replace(/\/$/, '')
  if (fromEnv) return fromEnv
  if (typeof window !== 'undefined' && window.location.origin) return window.location.origin
  return ''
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

export function resolveMeta(pathname: string): PageMeta {
  const path = pathname.replace(/\/$/, '') || '/'
  if (path === '/') return { ...defaults, path: '/' }
  if (path === '/projects') {
    return {
      title: `Projects — ${site.name}`,
      description: 'Собственные разработки, фирменная система и цифровые объекты Project Studio Design. Не клиентское портфолио.',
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
      title: `Visual — ${site.name}`,
      description: 'Графические пластины и композиционные исследования фирменного модуля Project Studio Design.',
      path,
    }
  }
  if (path === '/research') {
    return {
      title: `Research — ${site.name}`,
      description: 'Исследования технологий, искусственного интеллекта и методов сборки цифрового пространства.',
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
      title: `Journal — ${site.name}`,
      description: 'Заметки проекта и публикации на VK, VC.ru, YouTube и Telegram.',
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
      title: `About — ${site.name}`,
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
  document.title = meta.title
  upsertMeta('meta[name="description"]', 'name', 'description', meta.description)
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', meta.title)
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', meta.description)
  upsertMeta('meta[property="og:type"]', 'property', 'og:type', 'website')
  upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary')
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title)
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description)

  const origin = siteOrigin()
  const url = origin ? `${origin}${meta.path}` : meta.path
  const image = origin ? `${origin}/brand/mark-dark.png` : ''
  if (origin) {
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', url)
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', image)
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', image)
    let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = url
  }
}

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  alternateName: site.short,
  description: site.description,
  foundingDate: '2026-09',
  founder: { '@type': 'Person', name: 'Андрей Кадыров' },
}
