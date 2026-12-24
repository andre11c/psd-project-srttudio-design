import { Link, Navigate, useParams } from 'react-router-dom'
import VisualPlate from '../components/visual/VisualPlate'
import { getAdjacentProjects, getProject, NATURE_LABEL, STATUS_LABEL } from '../data/projects'

export default function ProjectDetailPage() {
  const { slug = '' } = useParams()
  const project = getProject(slug)
  if (!project) return <Navigate to="/projects" replace />
  const { prev, next } = getAdjacentProjects(project.slug)

  return (
    <>
      <header className="page-header">
        <div>
          <div className="page-kicker">
            {project.code} · {NATURE_LABEL[project.nature]} · {STATUS_LABEL[project.status]}
            {project.created ? ` · ${project.created}` : ` · ${project.year}`}
          </div>
          <h1>{project.title}</h1>
        </div>
        <p>{project.summary}</p>
      </header>

      <div className="project-hero">
        <VisualPlate variant={project.cover} />
      </div>

      <div className="project-layout">
        <article className="article-body">
          <p className="mono" style={{ marginBottom: 24, color: 'var(--muted)' }}>
            Задача / концепция
          </p>
          {project.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </article>
        <aside>
          <div className="spec-list">
            <div>
              <span>Status</span>
              <b>{STATUS_LABEL[project.status]}</b>
            </div>
            <div>
              <span>Nature</span>
              <b>{NATURE_LABEL[project.nature]}</b>
            </div>
            {project.created ? (
              <div>
                <span>Created</span>
                <b>{project.created}</b>
              </div>
            ) : null}
            {project.tools?.map((tool) => (
              <div key={tool}>
                <span>Tool</span>
                <b>{tool}</b>
              </div>
            ))}
            {project.notes.map((note) => (
              <div key={note.label}>
                <span>{note.label}</span>
                <b>{note.value}</b>
              </div>
            ))}
          </div>
        </aside>
      </div>

      <nav className="adjacent" aria-label="Соседние проекты">
        {prev ? (
          <Link to={`/projects/${prev.slug}`}>
            <span className="dir">← Назад</span>
            <strong>{prev.title}</strong>
          </Link>
        ) : (
          <Link to="/projects">
            <span className="dir">← Архив</span>
            <strong>Все проекты</strong>
          </Link>
        )}
        {next ? (
          <Link to={`/projects/${next.slug}`}>
            <span className="dir">Далее →</span>
            <strong>{next.title}</strong>
          </Link>
        ) : (
          <Link to="/visual">
            <span className="dir">Далее →</span>
            <strong>Графика</strong>
          </Link>
        )}
      </nav>
    </>
  )
}
