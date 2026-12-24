export type VisualKind = 'identity' | 'type' | 'composition' | 'study'

export interface VisualWork {
  slug: string
  code: string
  title: string
  caption: string
  variant: number
  span: 'full' | 'wide' | 'tall' | 'square'
  kind: VisualKind
}

export const VISUAL_WORKS: VisualWork[] = [
  {
    slug: 'module-offset',
    code: 'V-01',
    title: 'Module Offset',
    caption: 'Два объёма, одно пересечение. Базовая пластина знака.',
    variant: 1,
    span: 'wide',
    kind: 'identity',
  },
  {
    slug: 'orbit-plan',
    code: 'V-02',
    title: 'Orbit Plan',
    caption: 'Орбиты вокруг модуля. Чертёж вращения без сцены.',
    variant: 2,
    span: 'tall',
    kind: 'study',
  },
  {
    slug: 'grid-cut',
    code: 'V-03',
    title: 'Grid Cut',
    caption: 'Сетка разрезает поле. Модуль держит центр.',
    variant: 3,
    span: 'square',
    kind: 'composition',
  },
  {
    slug: 'elevation-02',
    code: 'V-04',
    title: 'Elevation 02',
    caption: 'Фасад формы: горизонтальные сечения и координаты.',
    variant: 4,
    span: 'wide',
    kind: 'composition',
  },
  {
    slug: 'wire-density',
    code: 'V-05',
    title: 'Wire Density',
    caption: 'Каркасная плотность. Линия вместо заливки.',
    variant: 5,
    span: 'square',
    kind: 'study',
  },
  {
    slug: 'field-notes-plate',
    code: 'V-06',
    title: 'Field Plate',
    caption: 'Пластина для редакционных обложек. Знак как штамп.',
    variant: 6,
    span: 'tall',
    kind: 'identity',
  },
  {
    slug: 'axial-shift',
    code: 'V-07',
    title: 'Axial Shift',
    caption: 'Смещение по осям X/Y. Ошибки стыка как приём.',
    variant: 7,
    span: 'full',
    kind: 'composition',
  },
  {
    slug: 'quiet-volume',
    code: 'V-08',
    title: 'Quiet Volume',
    caption: 'Минимальная масса. Почти тишина, но не пустота.',
    variant: 8,
    span: 'square',
    kind: 'type',
  },
]

export const VISUAL_KINDS: Array<'All' | VisualKind> = ['All', 'identity', 'type', 'composition', 'study']

export const KIND_LABEL: Record<VisualKind, string> = {
  identity: 'Айдентика',
  type: 'Типографика',
  composition: 'Композиция',
  study: 'Исследование',
}

export function getVisual(slug: string) {
  return VISUAL_WORKS.find((item) => item.slug === slug)
}
