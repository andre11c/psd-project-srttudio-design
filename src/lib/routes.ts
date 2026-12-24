export type RouteId = 'index' | 'projects' | 'visual' | 'research' | 'journal' | 'about'

export interface NavItem {
  id: RouteId
  index: string
  label: string
  path: string
  en: string
  hint: string
}

export const NAV: NavItem[] = [
  { id: 'index', index: '00', label: 'Главная', path: '/', en: 'COMPOSITION', hint: 'Главная сцена' },
  { id: 'projects', index: '01', label: 'Проекты', path: '/projects', en: 'ARCHIVE', hint: 'Работы и разработки' },
  { id: 'visual', index: '02', label: 'Графика', path: '/visual', en: 'AESTHETICS', hint: 'Графика и форма' },
  { id: 'research', index: '03', label: 'Исследования', path: '/research', en: 'INQUIRY', hint: 'Исследования' },
  { id: 'journal', index: '04', label: 'Журнал', path: '/journal', en: 'NOTES', hint: 'Заметки и публикации' },
  { id: 'about', index: '05', label: 'О проекте', path: '/about', en: 'FIELD', hint: 'История и основатель' },
]

export function matchRoute(pathname: string): NavItem {
  const clean = pathname.replace(/\/$/, '') || '/'
  if (clean.startsWith('/projects')) return NAV[1]
  if (clean.startsWith('/visual')) return NAV[2]
  if (clean.startsWith('/research')) return NAV[3]
  if (clean.startsWith('/journal')) return NAV[4]
  if (clean.startsWith('/about') || clean.startsWith('/history')) return NAV[5]
  return NAV[0]
}
