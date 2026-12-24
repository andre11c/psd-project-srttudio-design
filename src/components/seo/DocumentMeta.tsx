import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { applyMeta, jsonLdFor, resolveMeta, siteOrigin, upsertJsonLd } from '../../lib/seo'

export default function DocumentMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = resolveMeta(pathname)
    applyMeta(meta)
    upsertJsonLd(jsonLdFor(pathname, siteOrigin()))
  }, [pathname])

  return null
}
