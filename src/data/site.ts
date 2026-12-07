export const siteConfig = {
  name: 'SkyWhy',
  title: 'Fullstack Developer',
  description:
    'Websites, web apps, and scripts built with TypeScript, React, Next.js, Node.js, and Python.',
  url: 'https://skaywhay.github.io/PortfolioSite',
  emailCodes: [
    115, 107, 97, 121, 109, 97, 107, 115, 54, 54, 64, 103, 109, 97, 105, 108, 46, 99, 111, 109,
  ] as const,
  links: {
    github: 'https://github.com/skaywhay',
    telegram: 'https://t.me/SkyWhySsS',
    linkedin: 'https://linkedin.com/in/skywhy',
  },
  social: {
    github: '@skaywhay',
    telegram: '@SkyWhySsS',
  },
}

export function getContactEmail(): string {
  return String.fromCharCode(...siteConfig.emailCodes)
}

export const navItems = [
  { href: '#projects', label: 'Projects' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export const skills = {
  frontend: [
    'React',
    'Next.js',
    'TypeScript',
    'Tailwind CSS',
    'TanStack Query',
    'React Hook Form',
    'Zod',
  ],
  backend: [
    'Node.js',
    'Fastify',
    'Python',
    'FastAPI',
    'Flask',
    'PostgreSQL',
    'Prisma',
    'Redis',
    'Docker',
  ],
  tools: [
    'Git',
    'Linux',
    'Vercel',
    'Cloudflare',
    'Supabase',
    'Vitest',
    'Playwright',
  ],
}
