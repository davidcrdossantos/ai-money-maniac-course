import type { MetadataRoute } from 'next'
import { courseConfig } from '@/lib/course-config'

export default function robots(): MetadataRoute.Robots {
  const base = courseConfig.siteUrl.replace(/\/$/, '')
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // Pages with a noindex tag (login, signup, pricing, /free-kit/thanks) stay crawlable so Google can see the tag.
        disallow: [
          '/api/',
          '/dashboard',
          '/course/module/',
          '/certificate',
          '/purchase/',
        ],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  }
}
