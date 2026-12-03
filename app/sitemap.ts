import type { MetadataRoute } from 'next'
import { courseConfig } from '@/lib/course-config'
import { siteConfig } from '@/lib/site-config'

// Public, indexable pages only. Add new pages here (Stage 2: /start-here, /verdicts, /tools, /sponsors).
const PAGES: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly' }[] = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/free-kit', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/course', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/about', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.4, changeFrequency: 'yearly' },
  { path: '/terms', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/privacy', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/refund', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/earnings-disclaimer', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/affiliate-disclosure', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/cookies', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/legal-notice', priority: 0.2, changeFrequency: 'yearly' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const base = courseConfig.siteUrl.replace(/\/$/, '')
  const lastModified = new Date(`${siteConfig.lastUpdated}T00:00:00Z`)
  return PAGES.map(p => ({
    url: `${base}${p.path === '/' ? '' : p.path}`,
    lastModified,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }))
}
