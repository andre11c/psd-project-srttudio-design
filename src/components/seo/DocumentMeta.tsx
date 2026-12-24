import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { applyMeta, organizationJsonLd, resolveMeta, siteOrigin } from '../../lib/seo'
import { site } from '../../data/site'

export default function DocumentMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    applyMeta(resolveMeta(pathname))
  }, [pathname])

  const origin = siteOrigin()
  const image = origin ? `${origin}/brand/mark-dark.png` : '/brand/mark-dark.png'

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          ...organizationJsonLd,
          url: origin || undefined,
          image,
          sameAs: [
            'https://vk.ru/stud1o_des1gn',
            'https://vc.ru/studex',
            'https://www.youtube.com/@stud1o_des1gn',
            'https://t.me/stud10_des1gn',
          ],
          email: site.email,
        }),
      }}
    />
  )
}
