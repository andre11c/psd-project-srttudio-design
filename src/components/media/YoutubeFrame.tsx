import { channels } from '../../data/site'
import type { MediaItem } from '../../data/media'

export default function YoutubeFrame({ item }: { item?: MediaItem }) {
  if (item?.videoId) {
    return (
      <div className="embed-frame">
        <iframe
          title={item.title}
          src={`https://www.youtube-nocookie.com/embed/${item.videoId}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
        <div className="embed-meta">
          <span>{item.title}</span>
          <a href={item.url} target="_blank" rel="noreferrer">
            Оригинал →
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="embed-frame youtube-channel">
      <div className="embed-meta">
        <span className="mono">YOUTUBE · CHANNEL</span>
        <a href={channels.youtube.url} target="_blank" rel="noreferrer">
          Открыть канал {channels.youtube.handle} →
        </a>
      </div>
      <p>
        Видео смотрятся через официальный YouTube Player. Пока в каталоге нет идентификаторов роликов,
        здесь остаётся переход на канал — без фиктивных превью и без скрытого API.
      </p>
    </div>
  )
}
