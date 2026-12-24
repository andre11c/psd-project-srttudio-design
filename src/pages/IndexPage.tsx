import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import CoordinateGrid from '../components/grid/CoordinateGrid'
import SplitTitle from '../components/motion/SplitTitle'
import SvgDraw from '../components/motion/SvgDraw'
import Mark from '../components/brand/Mark'
import HeroScaffold from '../components/geometry/HeroScaffold'
import PresenceField from '../components/presence/PresenceField'
import ToolsWorkflow from '../components/tools/ToolsWorkflow'
import { useIndexScroll } from '../components/motion/IndexScroll'
import { PUBLIC_CHANNELS, practice, site } from '../data/site'
import { JOURNAL } from '../data/journal'
import { RESEARCH } from '../data/research'
import { founder, TIMELINE } from '../data/about'
import { canUseWebGL, getEffectLevel, isCoarsePointer } from '../lib/device'
import { formatDate } from '../lib/format'

const GeometryScene = lazy(() => import('../components/three/GeometryScene'))

export default function IndexPage() {
  const space = useRef<HTMLDivElement>(null)
  const notes = [...JOURNAL, ...RESEARCH].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3)
  const [coord, setCoord] = useState({ x: '00.00', y: '00.00' })
  const [sceneOn, setSceneOn] = useState(false)
  useIndexScroll(space)

  useEffect(() => {
    if (getEffectLevel() !== 'full' || !canUseWebGL()) return
    setSceneOn(true)
  }, [])

  useEffect(() => {
    if (isCoarsePointer()) return
    const onMove = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth) * 12
      const y = (event.clientY / window.innerHeight) * 8
      setCoord({
        x: x.toFixed(2).padStart(5, '0'),
        y: y.toFixed(2).padStart(5, '0'),
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <div className="index-space" ref={space}>
      <section className="hero">
        <CoordinateGrid reactive quiet />
        <HeroScaffold />
        <span className="corner-label tl">{coord.x} / X</span>
        <span className="corner-label tr">{coord.y} / Y</span>
        <span className="corner-label bl">GRID 12 × 08</span>
        <span className="corner-label br">Z · 001</span>

        <div className="hero-copy">
          <div className="hero-kicker">DESIGN / TECHNOLOGY / IDEAS</div>
          <SplitTitle lines={['PROJECT', 'STUDIO', 'DESIGN']} ghostLast split="chars" />
          <p className="hero-sub">{site.tagline}</p>
          <ul className="hero-axes">
            {practice.map((item) => (
              <li key={item.id}>
                <Link to={item.path}>
                  <span className="mono">{item.id}</span>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-stage">
          {sceneOn ? (
            <Suspense
              fallback={
                <div className="hero-scene hero-fallback">
                  <Mark size="70%" tone="line" />
                </div>
              }
            >
              <GeometryScene />
            </Suspense>
          ) : (
            <div className="hero-scene hero-fallback">
              <Mark size="70%" tone="line" />
            </div>
          )}
        </div>

        <div className="hero-meta">
          <span>
            INDEPENDENT PROJECT
            <br />
            {site.concept.toUpperCase()}
          </span>
          <a
            href="#statement"
            onClick={(event) => {
              event.preventDefault()
              document
                .getElementById('statement')
                ?.scrollIntoView({ behavior: 'auto', block: 'start' })
            }}
          >
            К СОДЕРЖАНИЮ
            <span aria-hidden="true">↓</span>
          </a>
          <span>
            PSD / 00 INDEX
            <br />
            {site.founded.toUpperCase()}
          </span>
        </div>
      </section>

      <section className="manifest" id="statement" data-chapter>
        <div className="section-index" style={{ marginBottom: 28 }}>
          <span>01 / STATEMENT</span>
          <span>THE FIELD</span>
        </div>
        <div>
          <h2 data-title>
            Пространство,
            <br />
            а не витрина.
          </h2>
          <SvgDraw />
          <p data-item>
            Project Studio Design — самостоятельный творческий и технологический проект. Здесь
            встречаются графический дизайн, визуальные эксперименты, исследования и собственные
            цифровые разработки. Без выдуманной команды, без клиентского театра, без шаблона
            агентства.
          </p>
        </div>
      </section>

      <section className="field-list" data-chapter>
        <div className="section-index">
          <span>02 / ПРАКТИКА</span>
          <span>FOUR AXES</span>
        </div>
        {practice.map((item) => (
          <Link key={item.id} to={item.path} className="field-row" data-item>
            <span className="mono">{item.id}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <span className="mono">{item.en}</span>
          </Link>
        ))}
      </section>

      <section className="section notes-strip" data-chapter>
        <div className="section-index">
          <span>03 / ПУБЛИКАЦИИ</span>
          <span>JOURNAL + RESEARCH</span>
        </div>
        <div className="notes-grid">
          {notes.map((item) => (
            <Link
              key={item.slug}
              to={item.code.startsWith('R') ? `/research/${item.slug}` : `/journal/${item.slug}`}
              className="note-card"
              data-item
            >
              <span className="mono">
                {item.code} · {formatDate(item.date, 'short')}
              </span>
              <h3>{item.title}</h3>
              <p>{item.dek}</p>
            </Link>
          ))}
        </div>
        <Link className="mono section-more" to="/journal">
          ЖУРНАЛ И АРХИВ МЕДИА →
        </Link>
      </section>

      <ToolsWorkflow />
      <PresenceField />

      <section className="section origin-home" data-chapter>
        <div className="section-index">
          <span>06 / ORIGIN</span>
          <span>{site.founded.toUpperCase()}</span>
        </div>
        <div className="origin-grid">
          <div>
            <h2 className="display" data-title style={{ fontSize: 'clamp(36px, 5vw, 72px)' }}>
              {founder.name}
            </h2>
            <p className="mono" style={{ margin: '12px 0 20px', color: 'var(--accent)' }}>
              {founder.role}
            </p>
            <p className="lede" data-item>
              {founder.text}
            </p>
            <div className="history-close-links" style={{ marginTop: 24 }}>
              <Link className="mono" to="/history">
                ИСТОРИЯ ПРОЕКТА →
              </Link>
              <Link className="mono" to="/about">
                ОСНОВАТЕЛЬ И МЕТОД →
              </Link>
            </div>
          </div>
          <ol className="origin-steps">
            {TIMELINE.slice(0, 4).map((event) => (
              <li key={event.id} data-item>
                <span className="mono">{event.index}</span>
                <strong>{event.title}</strong>
                <em>{event.date || '—'}</em>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="close-block" data-chapter>
        <div className="close-mark" aria-hidden="true">
          <Mark size="100%" tone="line" />
        </div>
        <span className="mono">07 / CONTACT</span>
        <h2 data-title>
          Смотреть
          <br />
          дальше.
        </h2>
        <div className="contact-links">
          {PUBLIC_CHANNELS.map((channel) => (
            <a key={channel.id} href={channel.url} target="_blank" rel="noreferrer" data-item>
              {channel.label.toUpperCase()} →
            </a>
          ))}
          <a href={`mailto:${site.email}`} data-item>
            {site.email}
          </a>
        </div>
      </section>
    </div>
  )
}
