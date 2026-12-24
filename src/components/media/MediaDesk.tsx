import { useMemo, useState } from 'react'
import { CHANNEL_LIST, channels, type ChannelId } from '../../data/site'
import { getMedia, MEDIA_FILTERS, type MediaItem } from '../../data/media'
import { formatDate } from '../../lib/format'
import VkWall from './VkWall'
import YoutubeFrame from './YoutubeFrame'
import TelegramPost from './TelegramPost'

const FILTER_LABEL: Record<(typeof MEDIA_FILTERS)[number], string> = {
  all: 'Все материалы',
  vk: 'VK',
  vc: 'VC.ru',
  youtube: 'YouTube',
  telegram: 'Telegram',
}

function VcCard({ item }: { item: MediaItem }) {
  return (
    <article className="media-card vc-card">
      {item.cover ? (
        <img src={item.cover} alt="" loading="lazy" className="media-cover" />
      ) : (
        <div className="media-cover is-empty" aria-hidden="true" />
      )}
      <div className="embed-meta">
        <span className="mono">VC.RU · {channels.vc.handle}</span>
        <time dateTime={item.date}>{formatDate(item.date, 'short')}</time>
      </div>
      <h3>{item.title}</h3>
      {item.dek ? <p>{item.dek}</p> : null}
      <a href={item.url} target="_blank" rel="noreferrer">
        Открыть статью →
      </a>
    </article>
  )
}

export default function MediaDesk({ compact = false }: { compact?: boolean }) {
  const [filter, setFilter] = useState<(typeof MEDIA_FILTERS)[number]>('all')
  const items = useMemo(() => getMedia(filter), [filter])
  const videos = items.filter((item) => item.source === 'youtube')

  return (
    <section className={`media-desk ${compact ? 'is-compact' : ''}`}>
      <div className="filter-bar" role="group" aria-label="Источники публикаций">
        {MEDIA_FILTERS.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            className={filter === id ? 'is-on' : ''}
            onClick={() => setFilter(id)}
          >
            {FILTER_LABEL[id]}
          </button>
        ))}
      </div>

      {(filter === 'all' || filter === 'vk') && <VkWall />}

      {(filter === 'all' || filter === 'youtube') && (
        <YoutubeFrame item={videos[0]} />
      )}

      <div className="media-grid">
        {items
          .filter((item) => item.source !== 'vk')
          .slice(0, compact ? 4 : undefined)
          .map((item) => {
            if (item.source === 'vc') return <VcCard key={item.id} item={item} />
            if (item.source === 'telegram') return <TelegramPost key={item.id} item={item} />
            if (item.source === 'youtube' && item.videoId) {
              return <YoutubeFrame key={item.id} item={item} />
            }
            return null
          })}
      </div>

      {filter !== 'all' && items.length === 0 && filter !== 'vk' && filter !== 'youtube' ? (
        <p className="embed-note">В каталоге пока нет записей этого источника.</p>
      ) : null}

      {!compact && (
        <ul className="channel-index">
          {CHANNEL_LIST.map((channel) => (
            <li key={channel.id}>
              <span className="mono">{channel.label}</span>
              <a href={channel.url} target="_blank" rel="noreferrer">
                {channel.handle}
              </a>
              <p>{channel.note}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export type MediaFilter = ChannelId | 'all'
