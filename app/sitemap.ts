import type { MetadataRoute } from 'next'
import { courseConfig } from '@/lib/course-config'
import { siteConfig } from '@/lib/site-config'
import { getPublishedVerdicts } from '@/lib/verdicts'

// Public, indexable pages only. Published verdicts are added automatically.
const PAGES: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly' }[] = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/free-kit', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/start-here', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/verdicts', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/tools', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/sponsors', priority: 0.4, changeFrequency: 'monthly' },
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
  const pages: MetadataRoute.Sitemap = PAGES.map(p => ({
    url: `${base}${p.path === '/' ? '' : p.path}`,
    lastModified,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }))
  const verdicts: MetadataRoute.Sitemap = getPublishedVerdicts().map(v => ({
    url: `${base}/verdicts/${v.slug}`,
    lastModified: v.date ? new Date(`${v.date}T00:00:00Z`) : lastModified,
    changeFrequency: 'monthly',
    priority: 0.7,
  }))
  return [...pages, ...verdicts]
}
