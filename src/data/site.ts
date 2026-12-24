export const site = {
  name: 'Project Studio Design',
  short: 'PSD',
  tagline: 'Пространство дизайна, технологий и идей.',
  concept: 'Experimental Digital Architecture',
  year: 2026,
  founded: '18–20 сентября 2026',
  email: 'azzet.008.fuigma@gmail.com',
  description:
    'Независимый творческий и технологический проект. Графический и цифровой дизайн, визуальные эксперименты, исследования и собственные разработки.',
}

export const channels = {
  vk: {
    id: 'vk',
    label: 'VK',
    url: 'https://vk.ru/stud1o_des1gn',
    handle: 'stud1o_des1gn',
    note: 'Официальное сообщество. В Журнале нет отдельной полки записей VK.',
  },
  vc: {
    id: 'vc',
    label: 'VC.ru',
    url: 'https://vc.ru/studex',
    handle: '@studex',
    note: 'Редакционные статьи. Каталог обновляется без смены интерфейса.',
    presence: 'Публикационная площадка. Статьи о дизайне, технологиях и методе.',
  },
  youtube: {
    id: 'youtube',
    label: 'YouTube',
    url: 'https://www.youtube.com/@stud1o_des1gn',
    handle: '@stud1o_des1gn',
    note: 'Официальный канал. В Журнале появятся ролики, когда будут известны идентификаторы видео.',
  },
  telegram: {
    id: 'telegram',
    label: 'Telegram',
    url: 'https://t.me/stud10_des1gn',
    handle: '@stud10_des1gn',
    note: 'Официальный канал. В каталог Журнала попадают только посты с реальным ID.',
    presence: 'Официальный канал. Заметки и материалы проекта.',
  },
} as const

export type ChannelId = keyof typeof channels

export const CHANNEL_LIST = [channels.vk, channels.vc, channels.youtube, channels.telegram]

/** Публичный блок площадок на сайте. VK и YouTube остаются официальными каналами. */
export const PUBLIC_CHANNELS = [channels.telegram, channels.vc]

export const practice = [
  {
    id: '01',
    title: 'Графический и цифровой дизайн',
    en: 'FORM / SYSTEM',
    path: '/visual',
    text: 'Композиция, типографика, визуальные системы и интерфейсы, в которых геометрия работает как язык, а не как декор.',
  },
  {
    id: '02',
    title: 'Визуальные эксперименты',
    en: 'STUDY / MOTION',
    path: '/visual',
    text: 'Кинетическая форма, пространственные конструкции, сетки и модули, которые можно наблюдать, разбирать и собирать заново.',
  },
  {
    id: '03',
    title: 'Технологии и ИИ',
    en: 'TOOL / MATERIAL',
    path: '/research',
    text: 'Инструменты рассматриваются как материал. Искусственный интеллект — не тема для лозунга, а среда для проверки гипотез.',
  },
  {
    id: '04',
    title: 'Исследования и публикации',
    en: 'NOTE / ARCHIVE',
    path: '/journal',
    text: 'Открытые заметки о методе, ограничениях и новых подходах. Не отчёт о победах — рабочий журнал наблюдений.',
  },
]
