export type ProjectCategory = 'Design' | 'Technology' | 'Visual' | 'Research'
export type ProjectStatus = 'concept' | 'experiment' | 'development' | 'completed'
export type ProjectLayout = 'feature' | 'split' | 'row'

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  concept: 'Концепция',
  experiment: 'Эксперимент',
  development: 'В разработке',
  completed: 'Завершённая работа',
}

export type ProjectNature = 'site' | 'tool' | 'study'

export const NATURE_LABEL: Record<ProjectNature, string> = {
  site: 'Модуль этого сайта',
  tool: 'Собственный инструмент',
  study: 'Исследование формы',
}

export interface Project {
  slug: string
  code: string
  title: string
  subtitle: string
  category: ProjectCategory
  year: string
  created?: string
  status: ProjectStatus
  nature: ProjectNature
  layout: ProjectLayout
  cover: number
  summary: string
  body: string[]
  tools?: string[]
  notes: { label: string; value: string }[]
}

export const PROJECTS: Project[] = [
  {
    slug: 'mark-system',
    code: 'PSD-01',
    title: 'Mark System',
    subtitle: 'Геометрия как модуль пространства',
    category: 'Design',
    year: '2026',
    created: '2026-09',
    status: 'development',
    nature: 'site',
    layout: 'feature',
    cover: 1,
    summary:
      'Фирменный знак из двух смещённых скруглённых квадратов разворачивается в пространственную систему: сетка, модуль, 3D-форма и правила сопряжения.',
    body: [
      'Знак Project Studio Design собран из двух одинаковых модулей. Они не складываются в символ «плюс» и не имитируют букву. Это стык двух объёмов: верхний левый и нижний правый, соединённые пересечением.',
      'Система описывает, как модуль живёт на плоскости, в интерфейсе и в пространстве. Радиус, шаг сетки, толщина обводки и смещение задаются как параметры, а не как набор случайных отступов.',
      'На сайте модуль появляется в трёх состояниях: плоский знак, чертёжная проекция и интерактивная пространственная форма. Все три состояния используют одну и ту же геометрию.',
    ],
    notes: [
      { label: 'Module', value: 'Dual rounded square' },
      { label: 'Offset', value: '30 / 100' },
      { label: 'Radius', value: '16 / 70' },
      { label: 'Field', value: 'Identity / Spatial' },
    ],
  },
  {
    slug: 'kinetic-field',
    code: 'PSD-02',
    title: 'Kinetic Field',
    subtitle: 'Типографика, которая держит ритм',
    category: 'Visual',
    year: '2026',
    created: '2026-10',
    status: 'experiment',
    nature: 'study',
    layout: 'split',
    cover: 2,
    summary:
      'Исследование заголовков как конструкции: раскрытие строк, задержка, обрезка по маске. Движение подчинено сетке, а не эффекту «оживления».',
    body: [
      'Кинетическая типографика часто выглядит как набор трюков. В этом исследовании движение рассматривается как чертёж: строки выходят из маски, интервал между ними задаёт паузу, а курсив и контур используются как разные материалы одной формы.',
      'Анимации собираются в последовательности, а не запускаются все сразу. Сначала сетка, затем знак, затем заголовок, затем служебные координаты.',
      'На слабых устройствах и при prefers-reduced-motion последовательность сворачивается до статичной композиции без потери иерархии.',
    ],
    notes: [
      { label: 'Type', value: 'Geist / Manrope' },
      { label: 'Motion', value: 'GSAP timeline' },
      { label: 'Constraint', value: 'Reduced motion' },
      { label: 'Field', value: 'Typography' },
    ],
  },
  {
    slug: 'spatial-index',
    code: 'PSD-03',
    title: 'Spatial Index',
    subtitle: 'Навигация как чертёжный индекс',
    category: 'Technology',
    year: '2026',
    created: '2026-10',
    status: 'development',
    nature: 'site',
    layout: 'row',
    cover: 3,
    summary:
      'Авторская навигация без стандартного верхнего меню. Разделы читаются как индекс чертежа: номер, имя, координата, короткое состояние при наведении.',
    body: [
      'Сайт Project Studio Design не использует привычную горизонтальную ленту ссылок. Индекс открывается как отдельный слой: крупные названия, служебные подписи, геометрический маркер активного раздела.',
      'Каждый маршрут имеет координату PSD / 00–05. Это не геймификация, а способ держать структуру в одном визуальном языке с сеткой и сценой.',
      'Маршрутизация собрана как статическое SPA: человекочитаемые адреса и запасной ответ сервера, чтобы прямое открытие и обновление страницы работали без backend.',
    ],
    notes: [
      { label: 'Router', value: 'BrowserRouter' },
      { label: 'Index', value: '00–05' },
      { label: 'Surface', value: 'Overlay + dock' },
      { label: 'Field', value: 'Interface' },
    ],
  },
  {
    slug: 'wireframe-studies',
    code: 'PSD-04',
    title: 'Wireframe Studies',
    subtitle: 'Слои формы в Three.js',
    category: 'Technology',
    year: '2026',
    created: '2026-10',
    status: 'development',
    nature: 'study',
    layout: 'split',
    cover: 4,
    summary:
      'Собственная 3D-композиция на основе фирменного модуля: сплошной объём, каркас, орбиты и реакция на курсор и прокрутку.',
    body: [
      'Сцена не использует готовые модели. Два скруглённых объёма повторяют знак. Вокруг них строятся каркасные оболочки, орбитальные кольца и точечный контур.',
      'Курсор смещает группу с инерцией. Прокрутка разводит слои по оси Z, как разрез архитектурной модели. Вращение медленное и непрерывное, без хаотичных колебаний.',
      'Three.js подключается только на страницах со сценой. На мобильных устройствах снижается плотность геометрии и частота кадров, чтобы не держать процессор постоянной нагрузкой.',
    ],
    notes: [
      { label: 'Engine', value: 'Three.js / R3F' },
      { label: 'Layers', value: 'Solid / Wire / Orbit' },
      { label: 'Input', value: 'Pointer + scroll' },
      { label: 'Field', value: 'Spatial form' },
    ],
  },
  {
    slug: 'editorial-grid',
    code: 'PSD-05',
    title: 'Editorial Grid',
    subtitle: 'Журнальная структура без шаблона колонок',
    category: 'Design',
    year: '2026',
    created: '2026-11',
    status: 'development',
    nature: 'site',
    layout: 'row',
    cover: 5,
    summary:
      'Система вёрстки для Journal и Research: крупный заголовок, дата, служебная координата, поле текста и навигация к соседним материалам.',
    body: [
      'Редакционные страницы собраны как чертёж документа, а не как блог-карточки. Дата, код материала и время чтения стоят в одном регистре с координатной сеткой сайта.',
      'Текст не заполняется рыбой. Каждый материал имеет начало, развитие и выход к связанным разделам. Изображение — не стоковая обложка, а процедурная пластина той же геометрии.',
      'Цель — чтобы публикации выглядели частью пространственной системы, а не приклеенным к сайту блогом.',
    ],
    notes: [
      { label: 'Format', value: 'Title / Date / Body' },
      { label: 'Plates', value: 'Procedural SVG' },
      { label: 'Nav', value: 'Prev / Next' },
      { label: 'Field', value: 'Editorial' },
    ],
  },
  {
    slug: 'digital-architecture',
    code: 'PSD-06',
    title: 'Digital Architecture',
    subtitle: 'Сам сайт как экспериментальный объект',
    category: 'Research',
    year: '2026',
    created: '2026-12',
    status: 'completed',
    nature: 'site',
    layout: 'feature',
    cover: 6,
    summary:
      'Текущий сайт — не витрина услуг, а самостоятельный цифровой объект. Статическая сборка, собственные иллюстрации, управляемая анимация и отказ от шаблонной структуры лендинга.',
    body: [
      'Project Studio Design публикует этот сайт как рабочую среду. Здесь нет клиентского портфолио, отзывов и выдуманной команды. Есть геометрия, разделы, тексты и инструменты, которыми проект пользуется сам.',
      'Техническое ограничение — полная статичность. Нет обязательного backend, нет платных API, нет серверной маршрутизации. Это сознательный выбор независимости, а не упрощение.',
      'Визуальная концепция Experimental Digital Architecture описывает метод: премиальный минимализм, техническая геометрия, кинетическая типографика и пространственные композиции, собранные в одну систему.',
    ],
    tools: ['React', 'TypeScript', 'Vite', 'Three.js', 'GSAP'],
    notes: [
      { label: 'Stack', value: 'React / Vite / Three' },
      { label: 'Publish', value: 'Static / Pages' },
      { label: 'Constraint', value: 'Static only' },
      { label: 'Field', value: 'Product / Space' },
    ],
  },
  {
    slug: 'studio-color',
    code: 'PSD-07',
    title: 'Studio Color',
    subtitle: 'Инструмент для палитр, контраста и design tokens',
    category: 'Technology',
    year: '2026',
    created: '2026-12-09',
    status: 'development',
    nature: 'tool',
    layout: 'split',
    cover: 7,
    summary:
      'Собственная разработка Project Studio Design: создание и анализ цветовых палитр. Версия 10.0 работает с RGB, HSL, LAB, LCH, OKLab и OKLCH, считает различия CIE и проверяет контраст по WCAG 2.2.',
    body: [
      'Studio Color появился как рабочий инструмент, а не как демонстрация. Нужно было собирать палитры, сравнивать оттенки и проверять, выдерживают ли они текст на фоне.',
      'В открытой версии доступны генерация и редактирование палитр, работа с несколькими цветовыми пространствами, расчёт цветовых различий CIE76 / CIE94 / CIEDE2000, проверка контраста WCAG 2.2, гармонии, кластеризация и обмен данными через design tokens.',
      'Инструмент публикуется отдельно от этого сайта. Текущая сборка: andre11c.github.io/studio-color. Это живой объект, а не макет.',
    ],
    tools: ['Color science', 'WCAG 2.2', 'Design tokens'],
    notes: [
      { label: 'Release', value: '10.0' },
      { label: 'Spaces', value: 'RGB / HSL / LAB / OKLCH' },
      { label: 'Public', value: 'andre11c.github.io/studio-color' },
      { label: 'Field', value: 'Tool' },
    ],
  },
]

export const PROJECT_CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Design',
  'Technology',
  'Visual',
  'Research',
]

export const PROJECT_CATEGORY_LABEL: Record<'All' | ProjectCategory, string> = {
  All: 'Все',
  Design: 'Дизайн',
  Technology: 'Технологии',
  Visual: 'Графика',
  Research: 'Исследования',
}

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((item) => item.slug === slug)
}

export function getAdjacentProjects(slug: string): { prev?: Project; next?: Project } {
  const index = PROJECTS.findIndex((item) => item.slug === slug)
  if (index < 0) return {}
  return {
    prev: PROJECTS[index - 1],
    next: PROJECTS[index + 1],
  }
}
