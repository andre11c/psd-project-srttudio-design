import { useMemo, useState } from 'react'
import AnalyticsSnapshot from './AnalyticsSnapshot'
import Reveal from '../motion/Reveal'
import {
  DEVELOPMENT_LEAD,
  DEVELOPMENT_STATUS_LABEL,
  DEVELOPMENT_TENSE_LABEL,
  categoryLabel,
  stageTense,
  visibleDevelopment,
  type DevelopmentStage,
} from '../../data/development'
import { formatDate } from '../../lib/format'

function stageWhen(stage: DevelopmentStage) {
  if (stage.period) return stage.period
  if (stage.date) return formatDate(stage.date)
  return 'Без фиксированной даты'
}

function initialOpen(stages: DevelopmentStage[]) {
  return stages.find((stage) => stage.analytics)?.id ?? stages.find((stage) => stage.status === 'active')?.id ?? null
}

export default function TrajectoryMap() {
  const stages = useMemo(() => visibleDevelopment(), [])
  const [openId, setOpenId] = useState<string | null>(() => initialOpen(stages))

  return (
    <section id="trajectory" className="section traj-section">
      <div className="section-index">
        <span>TRAJECTORY / MAP</span>
        <span>PAST · PRESENT · FUTURE</span>
      </div>
      <Reveal>
        <h2 className="display traj-title">{DEVELOPMENT_LEAD.title}</h2>
      </Reveal>
      <p className="lede traj-dek">{DEVELOPMENT_LEAD.dek}</p>
      <p className="traj-note">{DEVELOPMENT_LEAD.note}</p>

      <ol className="traj" aria-label="Траектория развития Project Studio Design">
        {stages.map((stage, index) => {
          const tense = stageTense(stage.status)
          const prev = stages[index - 1]
          const showBand = !prev || stageTense(prev.status) !== tense
          const open = openId === stage.id
          const panelId = `traj-panel-${stage.id}`
          const last = index === stages.length - 1

          return (
            <li
              key={stage.id}
              className={last ? 'traj-item is-tail' : 'traj-item'}
              data-status={stage.status}
              data-tense={tense}
            >
              {showBand ? (
                <p className="traj-band mono">
                  {DEVELOPMENT_TENSE_LABEL[tense]}
                </p>
              ) : null}
              <div className="traj-rail" aria-hidden="true">
                <span className="traj-node" />
              </div>
              <div className="traj-main">
                <button
                  type="button"
                  className="traj-head"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenId(open ? null : stage.id)}
                >
                  <span className="mono traj-index">{String(index + 1).padStart(2, '0')}</span>
                  <span className="traj-heading">
                    <strong>{stage.title}</strong>
                    <em>{stageWhen(stage)}</em>
                  </span>
                  <span className="traj-meta">
                    <span className="mono">{DEVELOPMENT_STATUS_LABEL[stage.status]}</span>
                    <span className="mono traj-cat">{categoryLabel(stage.category)}</span>
                  </span>
                </button>
                <div id={panelId} hidden={!open} className="traj-panel">
                  <p>{stage.description}</p>
                  {stage.details.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                  {stage.analytics ? (
                    <AnalyticsSnapshot
                      platform={stage.analytics.platform}
                      periodStart={stage.analytics.periodStart}
                      periodEnd={stage.analytics.periodEnd}
                    />
                  ) : null}
                </div>
              </div>
            </li>
          )
        })}
      </ol>

      <div className="traj-void" aria-hidden="true">
        <span className="traj-void-line" />
        <div className="traj-void-grid" />
        <div className="traj-void-mark" />
      </div>
      <p className="traj-void-caption mono">Карта не имеет конечной точки</p>
    </section>
  )
}
