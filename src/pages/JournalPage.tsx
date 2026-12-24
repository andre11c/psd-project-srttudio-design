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
        title="Журнал"
        text="Заметки проекта и публикации с подтверждёнными источниками. В каталоге — статьи VC.ru. Telegram, VK и YouTube указаны как официальные каналы, без фиктивных записей."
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
          <span>ПУБЛИКАЦИИ</span>
          <span>VC.RU</span>
        </div>
        <p className="lede" style={{ marginBottom: 28, maxWidth: '62ch' }}>
          В каталог попадают только материалы с рабочим адресом. Telegram-посты — только с реальным
          ID публикации. Пустые полки VK и YouTube убраны: каналы остаются в списке площадок ниже.
        </p>
        <MediaDesk />
      </section>
    </>
  )
}
