import { useEffect, useRef } from 'react'
import type { MediaItem } from '../../data/media'
import { formatDate } from '../../lib/format'

export default function TelegramPost({ item }: { item: MediaItem }) {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = host.current
    if (!el || !item.telegramPost) return
    el.innerHTML = ''
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://telegram.org/js/telegram-widget.js?22'
    script.setAttribute('data-telegram-post', item.telegramPost)
    script.setAttribute('data-width', '100%')
    script.setAttribute('data-dark', '1')
    el.appendChild(script)
    return () => {
      el.innerHTML = ''
    }
  }, [item.telegramPost])

  if (!item.telegramPost) return null

  return (
    <article className="media-card">
      <div className="embed-meta">
        <span className="mono">TELEGRAM</span>
        <time dateTime={item.date}>{formatDate(item.date, 'short')}</time>
      </div>
      <div ref={host} className="telegram-host" />
      <a href={item.url} target="_blank" rel="noreferrer">
        К оригинальному сообщению →
      </a>
    </article>
  )
}
