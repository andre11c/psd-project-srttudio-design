import {
  hasComparableTrend,
  metricSeries,
  periodMetrics,
  platformLabel,
  profileMetrics,
  type AnalyticsMetric,
} from '../../data/analytics'
import { formatCount, formatDateRange } from '../../lib/format'

function TrendLine({ series }: { series: AnalyticsMetric[] }) {
  if (series.length < 2) return null
  const width = 160
  const height = 32
  const max = Math.max(...series.map((row) => row.value), 1)
  const points = series
    .map((row, index) => {
      const x = (index / (series.length - 1)) * width
      const y = height - (row.value / max) * (height - 6) - 3
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')

  return (
    <svg className="traj-trend" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <polyline points={points} fill="none" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  )
}

export default function AnalyticsSnapshot({
  platform,
  periodStart,
  periodEnd,
}: {
  platform: string
  periodStart: string
  periodEnd: string
}) {
  const rows = periodMetrics(platform, periodStart, periodEnd)
  const profile = profileMetrics(platform)
  if (!rows.length && !profile.length) return null

  const source = rows[0]?.source ?? profile[0]?.source
  const trends = rows.filter((row) => hasComparableTrend(platform, row.metric))

  return (
    <div className="traj-stats">
      <div className="traj-stats-head">
        <span className="mono">{platformLabel(platform)}</span>
        <span className="mono">{formatDateRange(periodStart, periodEnd)}</span>
      </div>
      <p className="traj-stats-note">
        Показатели относятся к историческому периоду и не являются текущей статистикой.
        {source ? ` Источник: ${source}.` : ''}
      </p>
      {rows.length ? (
        <dl className="traj-stats-list">
          {rows.map((row) => {
            const series = metricSeries(platform, row.metric)
            const trending = series.length >= 2
            return (
              <div key={row.id}>
                <dt>{row.label}</dt>
                <dd>
                  <strong>{formatCount(row.value)}</strong>
                  {trending ? <TrendLine series={series} /> : null}
                </dd>
              </div>
            )
          })}
        </dl>
      ) : null}
      {profile.length ? (
        <>
          <p className="mono traj-stats-kicker">Показатель профиля · отдельная фиксация</p>
          <dl className="traj-stats-list">
            {profile.map((row) => (
              <div key={row.id}>
                <dt>{row.label}</dt>
                <dd>
                  <strong>{formatCount(row.value)}</strong>
                </dd>
                {row.note ? <p>{row.note}</p> : null}
              </div>
            ))}
          </dl>
        </>
      ) : null}
      {trends.length ? (
        <p className="embed-note" style={{ padding: 0, marginTop: 16 }}>
          Сопоставимые периоды есть у части метрик — показана только фактическая динамика, без
          расчёта роста.
        </p>
      ) : (
        <p className="embed-note" style={{ padding: 0, marginTop: 16 }}>
          Сопоставимой второй выборки нет, поэтому график роста не строится.
        </p>
      )}
    </div>
  )
}
