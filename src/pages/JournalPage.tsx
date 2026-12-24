import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader'
import VisualPlate from '../components/visual/VisualPlate'
import MediaDesk from '../components/media/MediaDesk'
import { JOURNAL } from '../data/journal'
import { formatDate } from '../lib/format'

export default function JournalPage() {
  const [lead, ...rest] = JOURNAL

  return (
    <>
      <PageHeader
        index="04"
        kicker="NOTES + MEDIA"
        title="Journal"
        text="Заметки проекта и публикации на внешних площадках. Социальные сети здесь не свёрнуты в четыре кнопки: доступные материалы смотрятся через официальные встраивания и каталог ссылок."
      />

      <section className="section">
        <div className="section-index">
          <span>NOTES</span>
          <span>FIELD JOURNAL</span>
        </div>
        <Link to={`/journal/${lead.slug}`} className="journal-lead">
          <div className="plate">
            <VisualPlate variant={lead.cover} />
          </div>
          <div className="info">
            <span className="mono">
              {lead.code} · {formatDate(lead.date)}
            </span>
            <strong>{lead.title}</strong>
            <p>{lead.dek}</p>
          </div>
        </Link>
        <div className="project-list">
          {rest.map((item) => (
            <Link key={item.slug} className="project-line" to={`/journal/${item.slug}`}>
              <span className="mono">{item.code}</span>
              <h2>{item.title}</h2>
              <p>{item.dek}</p>
              <span className="mono hide-sm">{item.read}</span>
              <span className="mono hide-sm">{formatDate(item.date, 'short')}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-index">
          <span>MEDIA DESK</span>
          <span>VK · VC · YT · TG</span>
        </div>
        <p className="lede" style={{ marginBottom: 28, maxWidth: '62ch' }}>
          Сайт статический: прямой сбор лент VK, YouTube и Telegram в браузере закрыт CORS. Поэтому
          статьи и посты хранятся в локальном каталоге, а просмотр идёт через официальные embed.
          Новые публикации добавляются в каталог данных, без смены интерфейса.
        </p>
        <MediaDesk />
      </section>
    </>
  )
}
