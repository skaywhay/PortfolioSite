export interface Project {
  id: string
  title: string
  category: string
  categoryRu: string
  description: string
  descriptionRu: string
  shortDescription: string
  shortDescriptionRu: string
  image?: string
  tags: string[]
  liveUrl?: string
  liveLabelKey?: 'liveDemo' | 'releases'
  repoUrl?: string
  featured: boolean
  order: number
}

export const projects: Project[] = [
  {
    id: 'ytapp',
    title: 'YT Deck',
    category: 'Desktop / Python',
    categoryRu: 'Десктоп / Python',
    description:
      'Desktop media downloader and stream processor supporting 1800+ sites via yt-dlp and FFmpeg. Includes byte-range trimming, live FFmpeg progress, Material 3 theming, and a WebView2 shell.',
    descriptionRu:
      'Десктопный загрузчик медиа и обработчик потоков для 1800+ сайтов на yt-dlp и FFmpeg. Есть обрезка по диапазонам, вывод прогресса FFmpeg, интерфейс в стиле Material 3 и оболочка на WebView2.',
    shortDescription: 'Media downloader for 1800+ platforms with FFmpeg trimming and WebView2 shell',
    shortDescriptionRu: 'Загрузчик медиа с 1800+ сайтов с обрезкой через FFmpeg и оболочкой WebView2',
    tags: ['Python', 'Flask', 'yt-dlp', 'FFmpeg', 'WebView2', 'JavaScript'],
    liveUrl: 'https://github.com/skaywhay/ytapp/releases',
    liveLabelKey: 'releases',
    repoUrl: 'https://github.com/skaywhay/ytapp',
    featured: true,
    order: 1,
  },
  {
    id: 'spherum-assistant',
    title: 'Сферум.Ассистент',
    category: 'Hackathon / VK Mini App',
    categoryRu: 'Хакатон / VK Mini App',
    description:
      'School document automation service for the Sferum (VK) ecosystem built for the "Идея фикс" hackathon. Generates Form 095/u PDFs with stamps and e-signatures on the server, adds QR verification, and enforces HMAC RBAC and rate limits.',
    descriptionRu:
      'Сервис для автоматизации школьного документооборота в экосистеме Сферум (VK), сделан на хакатоне «Идея фикс». Генерирует справки 095/у в PDF с печатями и ЭЦП на сервере, проверяет их по QR-коду, использует HMAC RBAC и rate limiting.',
    shortDescription: 'School document automation as a VK Mini App with server-side PDFs and QR checks',
    shortDescriptionRu: 'VK Mini App для школьных документов с серверной генерацией PDF и QR-проверкой',
    tags: ['React 19', 'TypeScript', 'FastAPI', 'Python', 'Docker', 'VK Bridge', 'ReportLab', 'SQLite'],
    repoUrl: 'https://github.com/skaywhay/spherum-assistant',
    featured: true,
    order: 2,
  },
  {
    id: 'hakaton-cifrovoy-cod',
    title: 'Цифровой код: Навигатор IT-профессий',
    category: 'Hackathon / SPA',
    categoryRu: 'Хакатон / SPA',
    description:
      'Career guidance SPA for 8th to 11th grade students built for the "Цифровой код" hackathon. Combines a 6-step diagnostic quiz matching 10 IT tracks, roadmaps, 8 mini-simulators, Canvas Cyber-ID cards, and Web Audio synthesis.',
    descriptionRu:
      'SPA по профориентации для учеников 8-11 классов с хакатона «Цифровой код». Включает тест из 6 шагов с подбором по 10 IT-направлениям, дорожные карты, 8 мини-симуляторов, генератор карточек на Canvas и синтез звука через Web Audio.',
    shortDescription: 'IT career diagnostic quiz, learning roadmaps, and 8 browser mini-simulators',
    shortDescriptionRu: 'Профориентационный тест, дорожные карты и 8 браузерных мини-симуляторов',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Canvas API', 'Web Audio API', 'LocalStorage'],
    liveUrl: 'https://skaywhay.github.io/hakaton-cifrovoy-cod/',
    liveLabelKey: 'liveDemo',
    repoUrl: 'https://github.com/skaywhay/hakaton-cifrovoy-cod',
    featured: true,
    order: 3,
  },
  {
    id: 'forewelink',
    title: 'Forewelink',
    category: 'Web',
    categoryRu: 'Веб',
    description: 'Static landing page built with HTML, CSS, and JavaScript.',
    descriptionRu: 'Статический лендинг на HTML, CSS и JavaScript.',
    shortDescription: 'Static landing page',
    shortDescriptionRu: 'Статический лендинг',
    tags: ['HTML', 'CSS', 'JavaScript'],
    repoUrl: 'https://github.com/skaywhay/forewelink',
    featured: false,
    order: 4,
  },
]

export function getFeaturedProjects(): Project[] {
  return projects.filter(p => p.featured).sort((a, b) => a.order - b.order)
}

export function getAllProjects(): Project[] {
  return [...projects].sort((a, b) => a.order - b.order)
}

export function getProjectById(id: string): Project | undefined {
  return projects.find(p => p.id === id)
}
