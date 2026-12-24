import { ASSIST_TOOLS, DESIGN_TOOLS, type Tool } from '../../data/tools'

function ToolRow({ tool, index }: { tool: Tool; index: string }) {
  const src = `${import.meta.env.BASE_URL}tools/${tool.mark}`

  return (
    <article className="tool-row" data-item>
      <span className="mono tool-index">{index}</span>
      <span className={`tool-mark${tool.invert ? ' is-invert' : ''}`}>
        <img src={src} alt="" width={40} height={40} />
      </span>
      <div className="tool-copy">
        <strong>{tool.name}</strong>
        <p>{tool.text}</p>
      </div>
    </article>
  )
}

export default function ToolsWorkflow() {
  return (
    <section className="section tools-section" data-chapter>
      <div className="section-index">
          <span>04 / ИНСТРУМЕНТЫ</span>
          <span>WORKFLOW</span>
      </div>
      <h2 className="display tools-title" data-title>
        Инструменты
        <br />
        <em>и рабочий процесс.</em>
      </h2>
      <p className="lede tools-dek" data-item>
        Программы, с которыми ведётся работа над проектом. Набор не универсален: каждый инструмент
        используется там, где он нужен.
      </p>

      <div className="tools-split">
        <div className="tools-group">
          <div className="tools-kicker">
            <span className="mono">01 / DESIGN SOFTWARE</span>
            <span className="mono">GRAPHIC</span>
          </div>
          {DESIGN_TOOLS.map((tool, i) => (
            <ToolRow key={tool.id} tool={tool} index={String(i + 1).padStart(2, '0')} />
          ))}
        </div>

        <div className="tools-group">
          <div className="tools-kicker">
            <span className="mono">02 / AI &amp; DEVELOPMENT</span>
            <span className="mono">ASSIST</span>
          </div>
          <p className="tools-note" data-item>
            Вспомогательные инструменты для отдельных процессов. Они не являются авторами работ
            Project Studio Design.
          </p>
          {ASSIST_TOOLS.map((tool, i) => (
            <ToolRow key={tool.id} tool={tool} index={String(i + 1).padStart(2, '0')} />
          ))}
        </div>
      </div>
    </section>
  )
}
