export const siteConfig = {
  name: 'ONLY',
  handle: 'OnlyVybe',
  title: 'ONLY — программные инструменты и цифровые системы',
  description: 'Независимый разработчик: программные инструменты, AI-эксперименты, автоматизация и цифровая приватность.',
  tagline: 'Практичные инструменты. Продуманные системы.',
  url: 'https://onlyvybe.github.io',
  avatar: '/images/only-personal-avatar.png',
};

export type ProjectCategory = 'Software' | 'AI' | 'Automation' | 'Bots' | 'Smart TV' | 'Privacy' | 'Experiments';

export const projects = [
  {
    slug: 'music-quiz-builder',
    title: 'Music Quiz Builder',
    category: 'Software' as ProjectCategory,
    description: '100% офлайн Android-конструктор музыкальных викторин: свои треки, аудио через SAF, подсказки, номинации и JSON-сценарии.',
    technologies: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Android'],
    status: 'MIT · v1.1 (подписанный release APK)',
    badge: 'MIT · v1.1',
    github: 'https://github.com/OnlyVybe/music-quiz-builder',
    toolUrl: '/quiz-builder',
    toolLabel: 'Открыть веб-конструктор JSON',
    featured: true,
    preview: '/images/projects/music-quiz-builder/01_home_dark.png',
    previewGallery: [
      '/images/projects/music-quiz-builder/01_home_dark.png',
      '/images/projects/music-quiz-builder/06_round_answer_voting.png',
      '/images/projects/music-quiz-builder/10_results_top3_chart.png'
    ],
    previewAlt: 'Главный экран Music Quiz Builder в тёмной теме',
    previewKind: 'collage',
    previewNote: 'В репозитории и APK нет встроенной музыки — всё добавляет пользователь. Релиз v1.1 содержит подписанный release APK (Releases v1.1).',
    problem: 'Нужен простой офлайн-инструмент для проведения музыкальных квизов без интернета, рекламы и привязки к чужому плейлисту.',
    functionality: ['Конструктор раундов с категориями и текстовыми подсказками', 'Привязка локальных аудиофайлов через Android SAF', 'Экспорт и импорт сценариев в формате JSON (без аудио)', 'Тёмная и светлая темы, fade-out, Топ-3, номинации и график лидеров'],
    limitations: 'В релизе v1.1 опубликован подписанный release APK (встроенной музыки нет — треки добавляет сам пользователь).'
  },
  {
    slug: 'cleanyourtv-kivi-24h600gr',
    title: 'CleanYourTV для KIVI 24H600GR',
    category: 'Smart TV' as ProjectCategory,
    description: 'Набор инструментов для настройки Android TV 7.1.1: обратимые изменения, резервное копирование и восстановление.',
    technologies: ['Android TV', 'Shell', 'Documentation'],
    status: 'Публичный проект',
    badge: 'Android TV · ADB',
    github: 'https://github.com/OnlyVybe/cleanyourtv-kivi-24h600gr',
    featured: true,
    preview: '/images/projects/kivi-before-after.png',
    previewAlt: 'До и после: стоковый лончер KIVI и новый домашний экран Apple TV-style',
    previewKind: 'image',
    previewNote: 'Локальная копия screenshot из публичного README проекта.',
    functionality: ['Документация модели и платформы', 'Инструкции по обратимым настройкам', 'Резервное копирование и восстановление'],
    limitations: 'Совместимость и результат зависят от конкретной модели и версии прошивки; актуальные условия описаны в репозитории.'
  },
  {
    slug: 'cleanyourtv-samsung-ue32n5300',
    title: 'CleanYourTV для Samsung UE32N5300',
    category: 'Privacy' as ProjectCategory,
    description: 'Руководство по настройке приватности телевизора Samsung UE32N5300 на Tizen 4.0.',
    technologies: ['Tizen', 'DNS', 'Privacy'],
    status: 'Публичный проект',
    badge: 'Tizen 4.0 · Privacy',
    github: 'https://github.com/OnlyVybe/cleanyourtv-samsung-ue32n5300',
    featured: true,
    previewKind: 'device',
    previewLabel: 'TIZEN 4.0',
    previewMeta: 'UE32N5300 / Full HD',
    previewNote: 'Screenshots не публикуются в upstream README из соображений privacy.',
    problem: 'Нужна документированная настройка приватности Samsung UE32N5300 без root и установки дополнительного ПО.',
    functionality: ['Настройки ACR и необязательных согласий', 'DNS-подход к блокировке телеметрии', 'Пошаговая публичная документация'],
    limitations: 'Доступные параметры зависят от версии Tizen и настроек конкретного телевизора.'
  },
  {
    slug: 'cleanyourtv-lg-43lj595v',
    title: 'CleanYourTV для LG 43LJ595V-ZD',
    category: 'Privacy' as ProjectCategory,
    description: 'Практическая настройка приватности и ограничение рекламного отслеживания на webOS.',
    technologies: ['webOS', 'DNS', 'Documentation'],
    status: 'Публичный проект',
    badge: 'webOS 3.9 · Privacy',
    github: 'https://github.com/OnlyVybe/cleanyourtv-lg-43lj595v',
    featured: true,
    previewKind: 'device',
    previewLabel: 'webOS 3.9.3',
    previewMeta: '43LJ595V-ZD / Full HD',
    previewNote: 'Screenshots не публикуются в upstream README из соображений privacy.',
    problem: 'Нужна понятная настройка приватности LG 43LJ595V-ZD с учетом возможностей webOS и DNS.',
    functionality: ['Описание доступных пунктов меню', 'Ограничение рекламного отслеживания', 'Инструкции по DNS и проверке изменений'],
    limitations: 'Набор доступных пунктов зависит от версии webOS и региональных настроек.'
  },
];

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/OnlyVybe', group: 'Разработка и технологии', icon: 'github', available: true },
  { label: 'Telegram', href: '', group: 'Общение', icon: 'telegram', available: false },
  { label: 'ВКонтакте', href: '', group: 'Общение', icon: 'vk', available: false },
];

export const focusAreas = [
  { number: '01', title: 'Software', text: 'Инструменты и системы, которые решают конкретную задачу.' },
  { number: '02', title: 'AI & Local Models', text: 'Исследование локальных моделей и практичных сценариев применения.' },
  { number: '03', title: 'Automation', text: 'Скрипты, боты и процессы, которые экономят время.' },
  { number: '04', title: 'Privacy', text: 'Настройки, документация и контроль цифровой среды.' },
];

export const technologies = ['Kotlin', 'Jetpack Compose', 'Python', 'TypeScript', 'PowerShell', 'Bash', 'AI / LLM', 'Android', 'Tizen', 'webOS', 'Technical Writing'];
