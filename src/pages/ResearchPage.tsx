import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader'
import VisualPlate from '../components/visual/VisualPlate'
import PlaneField from '../components/geometry/PlaneField'
import ScrollStroke from '../components/geometry/ScrollStroke'
import { RESEARCH } from '../data/research'
import { formatDate } from '../lib/format'

export default function ResearchPage() {
  const [lead, ...rest] = RESEARCH

  return (
    <>
      <PageHeader
        index="03"
        kicker="INQUIRY"
        title="Исследования"
        text="Исследования технологий, искусственного интеллекта, цифровых инструментов и методов сборки пространства. У каждой публикации — своя страница."
      />
      <section className="section">
        <Link to={`/research/${lead.slug}`} className="research-lead">
          <div className="plate">
            <VisualPlate variant={lead.cover} />
          </div>
          <div className="info">
            <span className="mono">
              {lead.code} · {formatDate(lead.date)} · {lead.read}
            </span>
            <h2>{lead.title}</h2>
            <p>{lead.dek}</p>
            <span className="mono">{lead.tags.join(' / ')}</span>
          </div>
        </Link>
        <div className="research-stack">
          {rest.map((item) => (
            <Link key={item.slug} className="research-row" to={`/research/${item.slug}`}>
              <span className="mono">{item.code}</span>
              <div>
                <h2>{item.title}</h2>
                <p>{item.dek}</p>
              </div>
              <span className="mono hide-sm">{formatDate(item.date, 'short')}</span>
            </Link>
          ))}
        </div>
        <ScrollStroke />
        <div className="cover-plate plane-cover" style={{ marginTop: 48 }}>
          <PlaneField />
        </div>
      </section>
    </>
  )
}
