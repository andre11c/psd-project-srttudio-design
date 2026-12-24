import { Link, Navigate, useParams } from 'react-router-dom'
import VisualPlate from '../components/visual/VisualPlate'
import { getAdjacentJournal, getJournal } from '../data/journal'
import { getAdjacentResearch, getResearch } from '../data/research'
import type { Article } from '../data/research'
import { formatDate } from '../lib/format'

export default function ArticlePage({ kind }: { kind: 'research' | 'journal' }) {
  const { slug = '' } = useParams()
  const article: Article | undefined = kind === 'research' ? getResearch(slug) : getJournal(slug)
  if (!article) return <Navigate to={kind === 'research' ? '/research' : '/journal'} replace />

  const adjacent = kind === 'research' ? getAdjacentResearch(article.slug) : getAdjacentJournal(article.slug)
  const base = kind === 'research' ? '/research' : '/journal'

  return (
    <>
      <header className="page-header">
        <div>
          <div className="page-kicker">
            {article.code} · {formatDate(article.date)} · {article.read}
          </div>
          <h1>{article.title}</h1>
        </div>
        <p>{article.dek}</p>
      </header>
      <div className="cover-plate">
        <VisualPlate variant={article.cover} />
      </div>
      <div className="article-layout">
        <article className="article-body">
          {article.body.map((block) => (
            <div key={block.text}>
              {block.heading ? <h2>{block.heading}</h2> : null}
              <p>{block.text}</p>
            </div>
          ))}
        </article>
        <aside className="article-meta">
          <span>{article.code}</span>
          <span>{article.tags.join(' / ')}</span>
          <span>{formatDate(article.date)}</span>
          <Link to={base}>← {kind === 'research' ? 'Исследования' : 'Журнал'}</Link>
        </aside>
      </div>
      <nav className="adjacent" aria-label="Соседние материалы">
        {adjacent.prev ? (
          <Link to={`${base}/${adjacent.prev.slug}`}>
            <span className="dir">← Назад</span>
            <strong>{adjacent.prev.title}</strong>
          </Link>
        ) : (
          <Link to={base}>
            <span className="dir">← К списку</span>
            <strong>К списку</strong>
          </Link>
        )}
        {adjacent.next ? (
          <Link to={`${base}/${adjacent.next.slug}`}>
            <span className="dir">Далее →</span>
            <strong>{adjacent.next.title}</strong>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </>
  )
}
