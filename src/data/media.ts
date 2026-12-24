import type { ChannelId } from './site'

/**
 * Каталог внешних публикаций.
 * Новые материалы добавляются сюда — интерфейс MediaDesk менять не нужно.
 *
 * Источник — этот файл + официальные embed.
 * Telegram попадает в каталог только с telegramPost и рабочим URL.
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
]

const FILTER_ORDER: ChannelId[] = ['vc', 'telegram', 'youtube', 'vk']

export const MEDIA_FILTERS: Array<'all' | ChannelId> = [
  'all',
  ...FILTER_ORDER.filter((id) => MEDIA.some((item) => item.source === id)),
]

export function getMedia(filter: 'all' | ChannelId = 'all') {
  const items = [...MEDIA].sort((a, b) => (a.date < b.date ? 1 : -1))
  if (filter === 'all') return items
  return items.filter((item) => item.source === filter)
}
