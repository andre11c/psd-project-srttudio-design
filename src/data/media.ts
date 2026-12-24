import type { ChannelId } from './site'

/**
 * Каталог внешних публикаций.
 * Новые материалы добавляются сюда — интерфейс MediaDesk менять не нужно.
 *
 * GitHub Pages не имеет backend, CORS закрывает прямую ленту VK / YouTube / Telegram / VC.ru.
 * Поэтому источник — этот файл + официальные embed (VK community widget, YouTube Player, Telegram Post Widget).
 * Не добавляйте вымышленные посты, просмотры и подписчиков.
 */
export interface MediaItem {
  id: string
  source: ChannelId
  title: string
  date: string
  url: string
  dek?: string
  cover?: string
  videoId?: string
  telegramPost?: string
  vkOwner?: string
  vkPost?: string
}

export const MEDIA: MediaItem[] = [
  {
    id: 'vc-vaibkoding',
    source: 'vc',
    title: 'Как вайбкодить и доводить проекты до конца',
    date: '2026-12-20',
    url: 'https://vc.ru/dev/3337691-vaibkoding-kak-zavershat-proekty-s-pomoshchyu-ii-instrumentov',
    dek: 'Бесплатные ИИ-инструменты, контроль кода и работа над незавершёнными проектами.',
  },
  {
    id: 'vc-nano-banana',
    source: 'vc',
    title: 'Как выжать максимум из Nano Banana 3 в Gemini Pro',
    date: '2026-12-19',
    url: 'https://vc.ru/design/3336635-maksimalnoe-ispolzovanie-nano-banana-3-v-gemini-pro',
    dek: 'От генерации картинок до рабочего процесса дизайнера: референсы, правка объектов, стиль.',
    cover: 'https://api.vc.ru/v2.9/cover/fb/s/6207280/1798123273/cover.jpg',
  },
  {
    id: 'vc-llm',
    source: 'vc',
    title: 'Как создать собственную языковую модель',
    date: '2026-12-19',
    url: 'https://vc.ru/dev/3336126-sozdanie-yazykovoy-modeli-ot-podgotovki-dannykh-do-razvertyvaniya',
    dek: 'От подготовки данных до обучения и развёртывания — без обещания готового продукта.',
  },
  {
    id: 'vc-anthropic',
    source: 'vc',
    title: 'Anthropic ограничивает разработку ИИ через Claude',
    date: '2026-12-19',
    url: 'https://vc.ru/ai/3336067-anthropic-ogranichivaet-dostup-k-ii-tehnologiyam',
    dek: 'Почему независимые разработчики теряют доступ к технологиям, которые сама компания продолжает использовать.',
  },
  {
    id: 'vc-fonts',
    source: 'vc',
    title: 'Как с помощью ИИ создавать шрифты: от идеи до полноценного TTF',
    date: '2026-12-19',
    url: 'https://vc.ru/design/3335171-sozdanie-shriftov-s-pomoshchyu-ii',
    dek: 'Рабочий маршрут от наброска буквы до файла шрифта.',
  },
  {
    id: 'vc-messenger',
    source: 'vc',
    title: 'Как создать мессенджер с помощью ИИ и не получить красивый чат без логики',
    date: '2026-12-18',
    url: 'https://vc.ru/ai/3332242-sozdanie-messendzhera-s-ii',
    dek: 'Почему интерфейс чата ещё не является мессенджером и с чего начинать первую версию.',
  },
  {
    id: 'vc-interior',
    source: 'vc',
    title: 'Как создать интерьер с помощью ИИ без знаний архитектуры и инженерии',
    date: '2026-12-16',
    url: 'https://vc.ru/design/3327723-sozdanie-interera-s-pomoshchyu-ii',
    dek: 'Почему красивый рендер ещё не является полноценным проектом.',
  },
  {
    id: 'tg-mito',
    source: 'telegram',
    title: 'MITO — Logo Concept & Identity Exploration | Sketch 001',
    date: '2026-12-22',
    url: 'https://t.me/stud10_des1gn',
    dek: 'Первое исследование знака: ручные эскизы, геометрия, монограмма. Начальный этап, не готовый брендбук.',
  },
  {
    id: 'tg-studio-color',
    source: 'telegram',
    title: 'Studio Color 10.0 — инструмент для работы с цветом',
    date: '2026-12-09',
    url: 'https://t.me/stud10_des1gn',
    dek: 'Палитры, цветовые пространства, контраст WCAG 2.2, design tokens. Живой инструмент: andre11c.github.io/studio-color',
  },
  {
    id: 'tg-structure',
    source: 'telegram',
    title: 'Почему хороший дизайн начинается не с красоты, а со структуры',
    date: '2026-12-08',
    url: 'https://t.me/stud10_des1gn',
    dek: 'Иерархия, модульная сетка, типографика, композиция, воздух и цветовая система.',
  },
  {
    id: 'tg-mining-kit',
    source: 'telegram',
    title: 'Mining-to-AI-Station-Kit',
    date: '2026-12-07',
    url: 'https://t.me/stud10_des1gn',
    dek: 'Экспериментальный набор скриптов для проверки оборудования. Не готовое профессиональное решение.',
  },
]

export const MEDIA_FILTERS: Array<'all' | ChannelId> = ['all', 'vk', 'vc', 'youtube', 'telegram']

export function getMedia(filter: 'all' | ChannelId = 'all') {
  const items = [...MEDIA].sort((a, b) => (a.date < b.date ? 1 : -1))
  if (filter === 'all') return items
  return items.filter((item) => item.source === filter)
}
