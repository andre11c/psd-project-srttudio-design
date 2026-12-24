/**
 * Зафиксированные аналитические снимки площадок.
 * Новые периоды и платформы добавляются сюда — интерфейс карты менять не нужно.
 *
 * Не смешивать периоды. Не считать рост без второй сопоставимой точки.
 * periodStart / periodEnd = null — показатель профиля, не оконной выборки.
 */

export type AnalyticsPlatform = string

export interface AnalyticsMetric {
  id: string
  platform: AnalyticsPlatform
  periodStart: string | null
  periodEnd: string | null
  metric: string
  label: string
  value: number
  unit: string
  source: string
  capturedAt: string
  note?: string
}

export const PLATFORM_LABEL: Record<string, string> = {
  pinterest: 'Pinterest',
  vk: 'VK',
  youtube: 'YouTube',
  telegram: 'Telegram',
  vc: 'VC.ru',
}

export function platformLabel(id: string) {
  return PLATFORM_LABEL[id] ?? id
}

export function isProfileMetric(row: AnalyticsMetric) {
  return !row.periodStart && !row.periodEnd
}

export const ANALYTICS: AnalyticsMetric[] = [
  {
    id: 'pinterest-2026-10-16-impressions',
    platform: 'pinterest',
    periodStart: '2026-10-16',
    periodEnd: '2026-11-15',
    metric: 'impressions',
    label: 'Показы контента',
    value: 42000,
    unit: 'count',
    source: 'Pinterest Analytics',
    capturedAt: '2026-11-15',
  },
  {
    id: 'pinterest-2026-10-16-audience',
    platform: 'pinterest',
    periodStart: '2026-10-16',
    periodEnd: '2026-11-15',
    metric: 'audience',
    label: 'Общая аудитория',
    value: 29000,
    unit: 'count',
    source: 'Pinterest Analytics',
    capturedAt: '2026-11-15',
  },
  {
    id: 'pinterest-2026-10-16-active-audience',
    platform: 'pinterest',
    periodStart: '2026-10-16',
    periodEnd: '2026-11-15',
    metric: 'active_audience',
    label: 'Активная аудитория',
    value: 317,
    unit: 'count',
    source: 'Pinterest Analytics',
    capturedAt: '2026-11-15',
  },
  {
    id: 'pinterest-2026-10-16-engagements',
    platform: 'pinterest',
    periodStart: '2026-10-16',
    periodEnd: '2026-11-15',
    metric: 'engagements',
    label: 'Вовлечения',
    value: 585,
    unit: 'count',
    source: 'Pinterest Analytics',
    capturedAt: '2026-11-15',
  },
  {
    id: 'pinterest-2026-10-16-saves',
    platform: 'pinterest',
    periodStart: '2026-10-16',
    periodEnd: '2026-11-15',
    metric: 'saves',
    label: 'Сохранения',
    value: 116,
    unit: 'count',
    source: 'Pinterest Analytics',
    capturedAt: '2026-11-15',
  },
  {
    id: 'pinterest-2026-10-16-outbound',
    platform: 'pinterest',
    periodStart: '2026-10-16',
    periodEnd: '2026-11-15',
    metric: 'outbound_clicks',
    label: 'Переходы на другие ресурсы',
    value: 29,
    unit: 'count',
    source: 'Pinterest Analytics',
    capturedAt: '2026-11-15',
  },
  {
    id: 'pinterest-profile-followers',
    platform: 'pinterest',
    periodStart: null,
    periodEnd: null,
    metric: 'followers',
    label: 'Подписчики',
    value: 923,
    unit: 'count',
    source: 'Pinterest Analytics',
    capturedAt: '2026-11-15',
    note: 'Отдельная историческая фиксация профиля. Не подтверждает текущее состояние.',
  },
]

export function periodMetrics(platform: string, periodStart: string, periodEnd: string) {
  return ANALYTICS.filter(
    (row) =>
      row.platform === platform &&
      row.periodStart === periodStart &&
      row.periodEnd === periodEnd &&
      !isProfileMetric(row),
  )
}

export function profileMetrics(platform: string) {
  return ANALYTICS.filter((row) => row.platform === platform && isProfileMetric(row))
}

export function metricSeries(platform: string, metric: string) {
  const rows = ANALYTICS.filter(
    (row) => row.platform === platform && row.metric === metric && !isProfileMetric(row),
  )
  const unique = new Map<string, (typeof ANALYTICS)[number]>()
  for (const row of rows) {
    unique.set(`${row.periodStart}|${row.periodEnd}`, row)
  }
  return [...unique.values()].sort((a, b) => {
    const left = a.periodStart ?? ''
    const right = b.periodStart ?? ''
    return left < right ? -1 : left > right ? 1 : 0
  })
}

export function hasComparableTrend(platform: string, metric: string) {
  return metricSeries(platform, metric).length >= 2
}
