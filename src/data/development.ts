/**
 * Траектория развития Project Studio Design.
 *
 * Новые этапы, уточнение дат и смена статуса выполняются здесь.
 * Компонент карты, маршруты и композиция страницы от числа записей не зависят.
 *
 * Статусы: completed — факт; active — текущий процесс;
 * open — возможность; exploratory — неопределённое будущее.
 * date и period могут быть null, если дата неизвестна.
 */

export type DevelopmentStatus = 'completed' | 'active' | 'open' | 'exploratory'
export type DevelopmentTense = 'past' | 'present' | 'future'
export type DevelopmentVisibility = 'public' | 'hidden'

export interface DevelopmentAnalyticsRef {
  platform: string
  periodStart: string
  periodEnd: string
}

export interface DevelopmentStage {
  id: string
  title: string
  description: string
  period: string | null
  date: string | null
  status: DevelopmentStatus
  category: string
  details: string[]
  visibility: DevelopmentVisibility
  analytics?: DevelopmentAnalyticsRef
}

export const DEVELOPMENT_LEAD = {
  title: 'Траектория развития',
  dek: 'Подтверждённые этапы, текущие направления и открытое поле, которое ещё не зафиксировано как план.',
  note: 'Траектория развития отражает подтверждённые этапы и текущие направления Project Studio Design. Будущие направления представлены как открытые возможности, а не как фиксированный план.',
}

export const DEVELOPMENT_STATUS_LABEL: Record<DevelopmentStatus, string> = {
  completed: 'Завершённый этап',
  active: 'В развитии',
  open: 'Открытое направление',
  exploratory: 'Неопределённое будущее',
}

export const DEVELOPMENT_TENSE_LABEL: Record<DevelopmentTense, string> = {
  past: 'Прошлое',
  present: 'Настоящее',
  future: 'Будущее',
}

export const DEVELOPMENT_CATEGORY_LABEL: Record<string, string> = {
  origin: 'Основание',
  identity: 'Идентичность',
  field: 'Направления',
  presence: 'Присутствие',
  publishing: 'Публикации',
  product: 'Разработки',
  prospect: 'Перспектива',
  horizon: 'Горизонт',
}

export function categoryLabel(id: string) {
  return DEVELOPMENT_CATEGORY_LABEL[id] ?? id
}

export function stageTense(status: DevelopmentStatus): DevelopmentTense {
  if (status === 'completed') return 'past'
  if (status === 'active') return 'present'
  return 'future'
}

export const DEVELOPMENT_STAGES: DevelopmentStage[] = [
  {
    id: 'founding',
    title: 'Основание проекта',
    period: '18–20 сентября 2026',
    date: null,
    status: 'completed',
    category: 'origin',
    visibility: 'public',
    description:
      'В этот интервал появляется Project Studio Design как самостоятельное поле. Точный календарный день внутри диапазона не фиксируется.',
    details: [
      'Проект основан Андреем Кадыровым. Это не готовая компания с командой и заранее собранной структурой, а начало независимой практики.',
      'Дальнейшие этапы читаются от этой точки. Сама дата нужна как факт происхождения, а не как легенда основания.',
    ],
  },
  {
    id: 'identity',
    title: 'Формирование визуальной идентичности',
    period: null,
    date: null,
    status: 'completed',
    category: 'identity',
    visibility: 'public',
    description:
      'Складывается визуальный язык: эксперименты, графический дизайн, фирменная геометрия и правила модуля. Точная дата этого периода неизвестна.',
    details: [
      'Ранняя практика связана с поиском формы, а не с витриной завершённых продуктов. Датированного архива первых работ нет.',
      'Знак из двух смещённых скруглённых квадратов появляется через пересмотр, а не как мгновенное решение. Он позже читается на плоскости и в пространстве.',
    ],
  },
  {
    id: 'expand',
    title: 'Расширение направлений',
    period: null,
    date: null,
    status: 'completed',
    category: 'field',
    visibility: 'public',
    description:
      'Поле перестаёт ограничиваться исключительно визуальным контентом. Точная дата поворота неизвестна.',
    details: [
      'В зону внимания входят цифровой дизайн, технологии, искусственный интеллект, исследования и цифровые продукты.',
      'Дизайн при этом остаётся осью. Новые направления добавляются к языку проекта, а не заменяют его.',
    ],
  },
  {
    id: 'presence',
    title: 'Цифровое присутствие и первые измеримые результаты',
    period: '16 октября – 15 ноября 2026',
    date: '2026-10-16',
    status: 'completed',
    category: 'presence',
    visibility: 'public',
    analytics: {
      platform: 'pinterest',
      periodStart: '2026-10-16',
      periodEnd: '2026-11-15',
    },
    description:
      'К осени 2026 года визуальные материалы проекта уже существуют на цифровых площадках. Pinterest даёт первую подтверждённую измеримую выборку — за фиксированный период, а не как текущий отчёт.',
    details: [
      'Показатели относятся только к окну 16 октября – 15 ноября 2026 года. Показы не равны уникальным посетителям, общая аудитория не равна числу подписчиков.',
      'Подписчики профиля зафиксированы отдельно и не используются как актуальная статистика. Динамика не рассчитывается: сопоставимой второй точки измерения нет.',
    ],
  },
  {
    id: 'publish',
    title: 'Публикации и медиаприсутствие',
    period: 'с 6 декабря 2026',
    date: '2026-12-06',
    status: 'active',
    category: 'publishing',
    visibility: 'public',
    description:
      'Подтверждённая публикационная деятельность на внешней площадке начинается 6 декабря 2026 года — открытие блога VC.ru (@studex). Направление развивается.',
    details: [
      'Собственные заметки Journal и Research датированы в материалах сайта начиная с основания, 18–20 сентября 2026. Это внутренний журнал, а не та же точка, что запуск VC.ru.',
      'Сообщество VK, каналы YouTube и Telegram указаны как официальные площадки. Дат их открытия в материалах проекта нет — они здесь не придумываются.',
    ],
  },
  {
    id: 'product',
    title: 'Собственные цифровые разработки',
    period: 'с декабря 2026',
    date: null,
    status: 'active',
    category: 'product',
    visibility: 'public',
    description:
      'С декабря 2026 года публикуются объекты, которые проект делает для себя: сайт, цифровые инструменты, интерфейсы и программные эксперименты, в том числе с участием ИИ.',
    details: [
      'Studio Color выходит 9 декабря 2026 как рабочий инструмент для палитр и контраста. Статус — в разработке. Текущий сайт собирается как самостоятельный цифровой объект.',
      'История описывает только публичные работы. Внутренние планы и невыпущенные разработки в эту карту не входят.',
    ],
  },
  {
    id: 'next',
    title: 'Следующий этап',
    period: null,
    date: null,
    status: 'open',
    category: 'prospect',
    visibility: 'public',
    description:
      'Открытое направление. Возможны новые цифровые разработки, развитие исследований, расширение визуального поля, другие форматы публикаций и технологические эксперименты.',
    details: [
      'Ни одно из этих направлений не утверждено как обязательный план и не привязано к дате. Появление зависит от интересов, экспериментов, результатов и доступных ресурсов.',
      'Если направление станет фактической работой, его статус в этой карте меняется через данные — без переписывания страницы.',
    ],
  },
  {
    id: 'horizon',
    title: 'За пределами текущей концепции',
    period: null,
    date: null,
    status: 'exploratory',
    category: 'horizon',
    visibility: 'public',
    description:
      'Project Studio Design сохраняет возможность менять направления, пробовать новые форматы и формировать дополнительные области деятельности.',
    details: [
      'Эта точка не закрывает историю. Конечная дата, количественные прогнозы и обещания роста здесь не задаются.',
      'Неопределённость — часть устройства проекта, а не незаполненная ячейка, которую нужно дописать заранее.',
    ],
  },
]

export function visibleDevelopment() {
  return DEVELOPMENT_STAGES.filter((stage) => stage.visibility === 'public')
}
