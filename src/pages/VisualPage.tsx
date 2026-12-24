import { useMemo, useState } from 'react'
import PageHeader from '../components/ui/PageHeader'
import VisualPlate from '../components/visual/VisualPlate'
import Lightbox from '../components/visual/Lightbox'
import WireLattice from '../components/geometry/WireLattice'
import { KIND_LABEL, VISUAL_KINDS, VISUAL_WORKS, type VisualKind } from '../data/visual'

export default function VisualPage() {
  const [kind, setKind] = useState<'All' | VisualKind>('All')
  const [active, setActive] = useState<string | null>(null)
  const works = useMemo(
    () => (kind === 'All' ? VISUAL_WORKS : VISUAL_WORKS.filter((item) => item.kind === kind)),
    [kind],
  )
  const current = works.find((item) => item.slug === active) ?? null
  const currentIndex = current ? works.findIndex((item) => item.slug === current.slug) : -1

  return (
    <>
      <PageHeader
        index="02"
        kicker="AESTHETICS"
        title="Графика"
        text="Пластины фирменной геометрии: айдентика, композиция, типографика. Это исследования модуля знака, а не клиентские макеты. Откройте работу для увеличения и полноэкранного просмотра."
      />
      <div className="visual-lattice">
        <WireLattice />
      </div>
      <div className="section" style={{ paddingBottom: 0 }}>
        <div className="filter-bar" role="group" aria-label="Тип работ">
          {VISUAL_KINDS.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={kind === item}
              className={kind === item ? 'is-on' : ''}
              onClick={() => setKind(item)}
            >
              {item === 'All' ? 'Все' : KIND_LABEL[item]}
            </button>
          ))}
        </div>
      </div>
      <section className="visual-board">
        {works.length === 0 ? (
          <p className="embed-note">В этом типе пока нет материалов.</p>
        ) : null}
        {works.map((work) => (
          <figure key={work.slug} className={`visual-cell ${work.span}`}>
            <button
              type="button"
              className="visual-open"
              data-cursor="hot"
              onClick={() => setActive(work.slug)}
            >
              <VisualPlate variant={work.variant} />
              <span className="visually-hidden">
                Открыть {work.title}
              </span>
            </button>
            <figcaption>
              <span>
                {work.code} · {work.title}
              </span>
              <span>{KIND_LABEL[work.kind]}</span>
            </figcaption>
          </figure>
        ))}
      </section>
      {current ? (
        <Lightbox
          work={current}
          onClose={() => setActive(null)}
          onPrev={() => {
            const next = currentIndex <= 0 ? works[works.length - 1] : works[currentIndex - 1]
            if (next) setActive(next.slug)
          }}
          onNext={() => {
            const next = currentIndex >= works.length - 1 ? works[0] : works[currentIndex + 1]
            if (next) setActive(next.slug)
          }}
        />
      ) : null}
    </>
  )
}
