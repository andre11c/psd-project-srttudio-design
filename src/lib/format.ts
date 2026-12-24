export function formatDate(value: string, month: 'short' | 'long' = 'long') {
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month,
    year: 'numeric',
  }).format(new Date(`${value}T00:00:00`))
}

export function formatDateRange(start: string, end: string, month: 'short' | 'long' = 'long') {
  return `${formatDate(start, month)} – ${formatDate(end, month)}`
}

export function formatCount(value: number) {
  return new Intl.NumberFormat('ru-RU').format(value)
}
