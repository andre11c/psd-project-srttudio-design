export type ToolGroup = 'design' | 'assist'

export type Tool = {
  id: string
  name: string
  mark: string
  group: ToolGroup
  invert: boolean
  text: string
}

export const DESIGN_TOOLS: Tool[] = [
  {
    id: 'figma',
    name: 'Figma',
    mark: 'figma.svg',
    group: 'design',
    invert: false,
    text: 'Проектирование интерфейсов, цифровые макеты и прототипирование.',
  },
  {
    id: 'photoshop',
    name: 'Adobe Photoshop',
    mark: 'photoshop.svg',
    group: 'design',
    invert: false,
    text: 'Обработка изображений, визуальные композиции и растровая графика.',
  },
  {
    id: 'illustrator',
    name: 'Adobe Illustrator',
    mark: 'illustrator.svg',
    group: 'design',
    invert: false,
    text: 'Векторная графика, графические элементы и визуальная идентичность.',
  },
  {
    id: 'indesign',
    name: 'Adobe InDesign',
    mark: 'indesign.svg',
    group: 'design',
    invert: false,
    text: 'Многостраничные материалы, редакционная вёрстка и публикации.',
  },
]

export const ASSIST_TOOLS: Tool[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    mark: 'openai.svg',
    group: 'assist',
    invert: true,
    text: 'Помощь в анализе, работе с информацией, идеями и подготовке материалов.',
  },
  {
    id: 'gemini',
    name: 'Gemini',
    mark: 'gemini.svg',
    group: 'assist',
    invert: true,
    text: 'Исследование, генерация идей и вспомогательные задачи.',
  },
  {
    id: 'cursor',
    name: 'Cursor AI',
    mark: 'cursor.svg',
    group: 'assist',
    invert: true,
    text: 'Помощь в разработке, работе с кодом и реализации цифровых продуктов.',
  },
]
