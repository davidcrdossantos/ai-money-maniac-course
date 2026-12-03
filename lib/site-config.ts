// lib/site-config.ts
// Site-level settings: course mode, last-updated date, free kit, video links, legal details
// and the three learning paths. Product facts (price, guarantee, contact email) stay in course-config.ts.
// Anything left as an empty string is hidden on the site until you fill it in.

export type CourseMode = 'live' | 'waitlist'

/**
 * Switch for /course.
 * 'live'     = sales page with buy button, sample lesson and program explainer.
 * 'waitlist' = buy button replaced by a waitlist form (tagged course-waitlist).
 * Existing buyers can always log in and see their lessons in either mode.
 * Can be overridden without a code change via NEXT_PUBLIC_COURSE_MODE.
 */
export const COURSE_MODE: CourseMode =
  process.env.NEXT_PUBLIC_COURSE_MODE === 'waitlist' ? 'waitlist' : 'live'

export interface VideoLink {
  title: string
  url: string
}

export const siteConfig = {
  // One date for the whole site. Shown in the footer as "Last updated".
  lastUpdated: '2026-12-03',

  // ── Free kit ────────────────────────────────────────────────────────────
  kit: {
    name: 'Build and Pitch Your First AI Website',
    shortName: 'the free kit',
    // The PDF lives in /public/free-kit/. Kit (ConvertKit) emails this link; the thank-you page links it too.
    // Rebuild it from content/free-kit/*.md with: python scripts/build-kit-pdf.py
    pdfUrl: '/free-kit/build-and-pitch-your-first-ai-website.pdf',
    pdfPages: 16,
    preview: {
      src: '/free-kit/kit-cover.png',
      width: 794,
      height: 1123,
      alt: 'Cover of the free kit: Build and Pitch Your First AI Website',
    },
    contents: [
      {
        title: 'A worked example',
        body: 'A full plan for a fictional local café: goals, sitemap, home page sections, sample copy and design direction.',
      },
      {
        title: 'Client brief template',
        body: 'The questions to ask before you build anything, ready to send or fill in on a 20-minute call.',
      },
      {
        title: '7 copy-paste prompts',
        body: 'Discovery, sitemap, copy, design, build, SEO and revisions, in order, each feeding the next.',
      },
      {
        title: 'Time and tool cost estimates',
        body: 'Hours per stage for your first build and after a few, plus what the tools typically cost and who pays.',
      },
      {
        title: 'Pricing ranges',
        body: 'Typical ranges for small business sites and monthly care, and how to pick your own number.',
      },
      {
        title: 'Cold pitch and proposal',
        body: 'A short outreach message, a follow-up line and a one-page proposal you can adapt.',
      },
      {
        title: 'Objection handling',
        body: 'Straight answers to "it is too expensive", "can I just use AI myself?" and six more.',
      },
      {
        title: 'Delivery checklist',
        body: 'Content, mobile, forms, SEO basics and handover, checked before you send the final invoice.',
      },
    ],
  },

  // ── Videos ──────────────────────────────────────────────────────────────
  // Leave a URL empty to hide that link.
  // Homepage "Watch a real build" link.
  featuredVideoUrl: '' as string,
  // Suggested next video on /free-kit/thanks. Falls back to the channel if empty.
  thanksNextVideo: {
    title: 'Watch a full build on the channel',
    url: '' as string,
  },
  // Sample lesson for /course in live mode. Use the YouTube embed form:
  // https://www.youtube-nocookie.com/embed/VIDEO_ID
  sampleLessonEmbedUrl: '' as string,
  // /start-here: up to 3 recommended videos per path. Empty entries are hidden.
  startHereVideos: {
    content: [] as VideoLink[],
    services: [] as VideoLink[],
    products: [] as VideoLink[],
  },

  // ── Legal ───────────────────────────────────────────────────────────────
  // Who runs the site, as shown on the Legal Notice, Terms and Privacy pages.
  legal: {
    operator: 'David Carlos dos Santos',
    businessType: 'freelance sole trader',
    tradingName: 'AI Money Maniac',
    country: 'Portugal',
    // Left blank by choice. Each appears on the Legal Notice, Terms and Privacy pages
    // automatically when filled in. Portuguese e-commerce law (DL 7/2004) lists the
    // address and NIF as required information for online sellers.
    address: '' as string,
    taxId: '' as string,
    phone: '' as string,
    supervisoryAuthority: 'the Comissão Nacional de Proteção de Dados (CNPD) in Portugal',
    // Date shown on all legal pages. Update when you change any of them.
    lastUpdated: 'December 3, 2026',
    emailProviderName: 'Kit (ConvertKit)',
  },

  // ── Photo ───────────────────────────────────────────────────────────────
  // Replace /public/david.jpg with your photo (square, at least 400 x 400).
  instructorPhoto: '/david.jpg',
} as const

/** "December 3, 2026" (US format for site copy) */
export function getLastUpdatedLabel(): string {
  return new Date(`${siteConfig.lastUpdated}T12:00:00Z`).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

// ── Learning paths ───────────────────────────────────────────────────────
export type PathId = 'content' | 'services' | 'products'

export interface LearningPath {
  id: PathId
  name: string
  title: string
  body: string
  badgeClass: string
  cardClass: string
}

export const learningPaths: LearningPath[] = [
  {
    id: 'content',
    name: 'AI Content',
    title: 'Build an AI-assisted content and video operation.',
    body: 'Start here if you came from the channel wanting AI video, faceless content or creator products.',
    badgeClass: 'bg-red-500/20 text-red-400',
    cardClass: 'border-red-500/40 bg-red-500/5',
  },
  {
    id: 'services',
    name: 'AI Services',
    title: 'Build and sell an AI-powered service to businesses.',
    body: 'Start here if you want to build things like websites, lead systems and assistants for paying clients.',
    badgeClass: 'bg-green-500/20 text-green-400',
    cardClass: 'border-green-500/40 bg-green-500/5',
  },
  {
    id: 'products',
    name: 'AI Products',
    title: 'Build and launch a digital product, AI app or micro-SaaS.',
    body: 'Start here if you would rather build one product and sell it many times than deliver client work.',
    badgeClass: 'bg-blue-500/20 text-blue-400',
    cardClass: 'border-blue-500/40 bg-blue-500/5',
  },
]

export function getPath(id: PathId): LearningPath {
  return learningPaths.find(p => p.id === id)!
}
