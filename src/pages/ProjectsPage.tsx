import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader'
import VisualPlate from '../components/visual/VisualPlate'
import {
  NATURE_LABEL,
  PROJECTS,
  PROJECT_CATEGORIES,
  PROJECT_CATEGORY_LABEL,
  STATUS_LABEL,
  type ProjectCategory,
} from '../data/projects'
import { isCoarsePointer } from '../lib/device'

export default function ProjectsPage() {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All')
  const [hot, setHot] = useState<string | null>(null)
  const items = useMemo(
    () => (filter === 'All' ? PROJECTS : PROJECTS.filter((item) => item.category === filter)),
    [filter],
  )
  const [lead, ...rest] = items
  const preview = items.find((item) => item.slug === hot)

  return (
    <>
      <PageHeader
        index="01"
        kicker="ARCHIVE"
        title="Проекты"
        text="Модули этого сайта, визуальные исследования и собственные инструменты. Это не клиентское портфолио: у каждой работы указан статус и характер материала."
      />
      <section className="section">
        <div className="filter-bar" role="group" aria-label="Направления">
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              className={filter === category ? 'is-on' : ''}
              onClick={() => setFilter(category)}
            >
              {PROJECT_CATEGORY_LABEL[category]}
            </button>
          ))}
        </div>

        {lead ? (
          <Link to={`/projects/${lead.slug}`} className="project-feature">
            <div className="plate">
              <VisualPlate variant={lead.cover} />
            </div>
            <div className="info">
              <span className="mono">
                {lead.code} · {NATURE_LABEL[lead.nature]} · {STATUS_LABEL[lead.status]}
              </span>
              <h2>{lead.title}</h2>
              <p>{lead.summary}</p>
            </div>
          </Link>
        ) : (
          <p className="embed-note">В этом направлении пока нет работ.</p>
        )}

        <div className="project-pairs">
          {rest
            .filter((item) => item.layout !== 'row')
            .slice(0, 2)
            .map((project) => (
              <Link key={project.slug} to={`/projects/${project.slug}`} className="project-split">
                <VisualPlate variant={project.cover} />
                <span className="mono">
                  {project.code} · {NATURE_LABEL[project.nature]} · {STATUS_LABEL[project.status]}
                </span>
                <strong>{project.title}</strong>
                <p>{project.subtitle}</p>
              </Link>
            ))}
        </div>

        <div className="project-archive" onMouseLeave={() => setHot(null)}>
          <div className="project-list">
            {rest.map((project) => (
              <Link
                key={project.slug}
                className="project-line"
                to={`/projects/${project.slug}`}
                onMouseEnter={() => {
                  if (!isCoarsePointer()) setHot(project.slug)
                }}
                onFocus={() => {
                  if (!isCoarsePointer()) setHot(project.slug)
                }}
              >
                <span className="mono">{project.code}</span>
                <h2>{project.title}</h2>
                <p>{project.subtitle}</p>
                <span className="mono hide-sm">{NATURE_LABEL[project.nature]}</span>
                <span className="mono hide-sm">{project.year}</span>
              </Link>
            ))}
          </div>
          {preview ? (
            <div className="project-hover-preview" aria-hidden="true">
              <VisualPlate variant={preview.cover} />
              <span className="mono">{preview.code}</span>
            </div>
          ) : null}
        </div>
      </section>
    </>
  )
}
