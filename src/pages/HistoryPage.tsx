import { useEffect, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/motion/Reveal'
import SplitTitle from '../components/motion/SplitTitle'
import VisualPlate from '../components/visual/VisualPlate'
import Mark from '../components/brand/Mark'
import WireLattice from '../components/geometry/WireLattice'
import ScrollStroke from '../components/geometry/ScrollStroke'
import TrajectoryMap from '../components/history/TrajectoryMap'
import {
  HISTORY_EXPAND,
  HISTORY_LEAD,
  HISTORY_NOTES,
  HISTORY_STAGES,
  HISTORY_VC,
  type HistoryLink,
  type HistoryStage,
} from '../data/history'
import { founder, supporter } from '../data/about'
import { formatDate } from '../lib/format'

function scrollToId(id: string) {
  // Lenis перехватывает behavior: 'smooth', из-за этого оглавление не доезжает до якоря.
  document.getElementById(id)?.scrollIntoView({ behavior: 'auto', block: 'start' })
}

function jumpTo(event: MouseEvent<HTMLAnchorElement>, id: string) {
  event.preventDefault()
  scrollToId(id)
  if (window.location.hash !== `#${id}`) {
    window.history.pushState(null, '', `#${id}`)
  }
}

function StageEssay({ stage }: { stage: HistoryStage }) {
  return (
    <div className="history-split">
      <div>
        {stage.body.map((block) => (
          <div key={block.text} className="history-copy">
            {block.heading ? <h3>{block.heading}</h3> : null}
            <p>{block.text}</p>
          </div>
        ))}
      </div>
      {stage.plate ? (
        <figure className="history-figure">
          <VisualPlate variant={stage.plate} />
          <figcaption className="mono">Пластина текущего языка · не архивный снимок</figcaption>
        </figure>
      ) : null}
    </div>
  )
}

function StageIdentity({ stage }: { stage: HistoryStage }) {
  return (
    <div className="history-identity">
      <div>
        {stage.body.map((block) => (
          <div key={block.text} className="history-copy">
            {block.heading ? <h3>{block.heading}</h3> : null}
            <p>{block.text}</p>
          </div>
        ))}
      </div>
      <div className="history-mark-field">
        <WireLattice />
        <Mark size="58%" tone="line" title="Фирменный модуль Project Studio Design" />
        {stage.notes ? (
          <dl className="history-spec">
            {stage.notes.map((note) => (
              <div key={note.label}>
                <dt>{note.label}</dt>
                <dd>{note.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </div>
  )
}

function StageExpand({ stage }: { stage: HistoryStage }) {
  return (
    <>
      {stage.body.map((block) => (
        <div key={block.text} className="history-copy" style={{ maxWidth: '62ch' }}>
          {block.heading ? <h3>{block.heading}</h3> : null}
          <p>{block.text}</p>
        </div>
      ))}
      <ul className="history-expand">
        {HISTORY_EXPAND.map((item) => (
          <li key={item.id}>
            <span className="mono">{item.id}</span>
            <strong>{item.title}</strong>
            <p>{item.text}</p>
          </li>
        ))}
      </ul>
    </>
  )
}

function PubList({ items }: { items: HistoryLink[] }) {
  return (
    <ol className="history-pub">
      {items.map((item) => {
        const inner = (
          <>
            <span className="mono">
              {item.source} · {formatDate(item.date, 'short')}
            </span>
            <strong>{item.title}</strong>
            {item.dek ? <p>{item.dek}</p> : null}
          </>
        )
        return (
          <li key={item.id}>
            {item.external ? (
              <a href={item.href} target="_blank" rel="noreferrer">
                {inner}
              </a>
            ) : (
              <Link to={item.href}>{inner}</Link>
            )}
          </li>
        )
      })}
    </ol>
  )
}

function StagePublish({ stage }: { stage: HistoryStage }) {
  return (
    <>
      {stage.body.map((block) => (
        <div key={block.text} className="history-copy" style={{ maxWidth: '62ch' }}>
          {block.heading ? <h3>{block.heading}</h3> : null}
          <p>{block.text}</p>
        </div>
      ))}
      <p className="mono history-pub-kicker">Журнал / Исследования</p>
      <PubList items={HISTORY_NOTES} />
      <p className="mono history-pub-kicker">VC.ru · с 6 декабря 2026</p>
      <PubList items={HISTORY_VC} />
      <p className="embed-note" style={{ padding: 0, marginTop: 20 }}>
        Порядок хронологический, от ранних записей к поздним. YouTube-ролики не включены:
        идентификаторов видео нет.
      </p>
    </>
  )
}

function StageTools({ stage }: { stage: HistoryStage }) {
  return (
    <div className="history-tools">
      <div>
        {stage.body.map((block) => (
          <div key={block.text} className="history-copy">
            {block.heading ? <h3>{block.heading}</h3> : null}
            <p>{block.text}</p>
          </div>
        ))}
      </div>
      <ul className="history-expand">
        <li>
          <span className="mono">07</span>
          <strong>
            <Link to="/projects/studio-color">Studio Color</Link>
          </strong>
          <p>PSD-07 · в разработке. Палитры, контраст, design tokens.</p>
        </li>
        <li>
          <span className="mono">06</span>
          <strong>
            <Link to="/projects/digital-architecture">Этот сайт</Link>
          </strong>
          <p>PSD-06 · завершённая работа. Статическая среда проекта.</p>
        </li>
        <li>
          <span className="mono">VS</span>
          <strong>
            <Link to="/visual">Пластины модуля</Link>
          </strong>
          <p>Исследования формы. Текущий язык, не архив раннего периода.</p>
        </li>
      </ul>
    </div>
  )
}

function StageNow({ stage }: { stage: HistoryStage }) {
  return (
    <div className="history-now">
      {stage.body.map((block) => (
        <div key={block.text} className="history-copy">
          {block.heading ? <h3>{block.heading}</h3> : null}
          <p>{block.text}</p>
        </div>
      ))}
    </div>
  )
}

function StageBody({ stage }: { stage: HistoryStage }) {
  if (stage.layout === 'identity') return <StageIdentity stage={stage} />
  if (stage.layout === 'expand') return <StageExpand stage={stage} />
  if (stage.layout === 'publish') return <StagePublish stage={stage} />
  if (stage.layout === 'tools') return <StageTools stage={stage} />
  if (stage.layout === 'now') return <StageNow stage={stage} />
  return <StageEssay stage={stage} />
}

export default function HistoryPage() {
  useEffect(() => {
    const syncHash = () => {
      const id = window.location.hash.replace(/^#/, '')
      if (id) scrollToId(id)
    }
    const frame = window.requestAnimationFrame(syncHash)
    window.addEventListener('popstate', syncHash)
    window.addEventListener('hashchange', syncHash)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('popstate', syncHash)
      window.removeEventListener('hashchange', syncHash)
    }
  }, [])

  return (
    <>
      <header className="page-header history-hero">
        <div>
          <div className="page-kicker">PSD / 05 · CHRONICLE</div>
          <SplitTitle lines={['История', 'проекта']} as="h1" />
        </div>
        <p>{HISTORY_LEAD.dek}</p>
      </header>

      <section className="section history-lead">
        <div className="section-index">
          <span>FOUNDING</span>
          <span>{HISTORY_LEAD.founded.toUpperCase()}</span>
        </div>
        <Reveal>
          <p className="lede" style={{ maxWidth: '58ch' }}>
            {HISTORY_LEAD.intro}
          </p>
        </Reveal>
        <ol className="history-toc">
          {HISTORY_STAGES.map((stage) => (
            <li key={stage.id}>
              <a href={`#${stage.id}`} onClick={(event) => jumpTo(event, stage.id)}>
                <span className="mono">{stage.roman}</span>
                <strong>{stage.title}</strong>
                <em>{stage.period}</em>
              </a>
            </li>
          ))}
          <li>
            <a href="#trajectory" onClick={(event) => jumpTo(event, 'trajectory')}>
              <span className="mono">MAP</span>
              <strong>Траектория развития</strong>
              <em>Карта</em>
            </a>
          </li>
        </ol>
      </section>

      {HISTORY_STAGES.map((stage) => (
        <section key={stage.id} id={stage.id} className={`section history-stage is-${stage.layout}`}>
          <div className="section-index">
            <span>
              {stage.roman} / {stage.kicker}
            </span>
            <span>{stage.dated ? stage.period.toUpperCase() : 'БЕЗ ФИКСИРОВАННОЙ ДАТЫ'}</span>
          </div>
          <Reveal>
            <h2 className="display history-stage-title">{stage.title}</h2>
          </Reveal>
          <p className="lede" style={{ margin: '16px 0 36px', maxWidth: '54ch' }}>
            {stage.lead}
          </p>
          <StageBody stage={stage} />
        </section>
      ))}

      <ScrollStroke />

      <TrajectoryMap />

      <section className="section people-block">
        <div className="section-index">
          <span>ORIGIN</span>
          <span>PEOPLE</span>
        </div>
        <div className="people-grid">
          <article>
            <span className="mono">FOUNDER</span>
            <h2>{founder.name}</h2>
            <p className="mono" style={{ color: 'var(--accent)', margin: '8px 0 16px' }}>
              {founder.role}
            </p>
            <p>
              Основал Project Studio Design в интервале 18–20 сентября 2026 года. Формирует концепцию,
              визуальное направление и технологические решения. Других биографических сведений эта
              страница не добавляет.
            </p>
          </article>
          <article>
            <span className="mono">SUPPORT</span>
            <h2>{supporter.name}</h2>
            <p className="mono" style={{ color: 'var(--muted)', margin: '8px 0 16px' }}>
              {supporter.role}
            </p>
            <p>{supporter.text}</p>
          </article>
        </div>
      </section>

      <section className="section history-close">
        <Reveal>
          <span className="mono">OPEN / CONTINUE</span>
          <h2 className="display" style={{ fontSize: 'clamp(36px, 5vw, 72px)', maxWidth: '16ch' }}>
            Смотреть дальше.
          </h2>
          <p className="lede" style={{ marginTop: 20 }}>
            Текущее состояние проекта читается в разделах, а не в заранее написанном финале.
          </p>
          <div className="history-close-links">
            <Link className="mono" to="/about">
              ← О проекте
            </Link>
            <Link className="mono" to="/projects">
              Проекты →
            </Link>
            <Link className="mono" to="/journal">
              Журнал →
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
