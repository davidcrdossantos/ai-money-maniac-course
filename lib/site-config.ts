// lib/site-config.ts
// Site-level settings for the email-first site: course mode, last-updated date,
// free kit details, placeholder URLs and the three learning paths.
// Product facts (price, guarantee, contact email) stay in course-config.ts.

export type CourseMode = 'live' | 'waitlist'

/**
 * Feature flag for /course.
 * 'live'     = sales page with buy button, sample lesson and sprint explainer.
 * 'waitlist' = buy button replaced by a waitlist form (tagged course-waitlist).
 * Existing buyers can always log in and see their lessons in either mode.
 * Can be overridden without a code change via NEXT_PUBLIC_COURSE_MODE.
 */
export const COURSE_MODE: CourseMode =
  process.env.NEXT_PUBLIC_COURSE_MODE === 'waitlist' ? 'waitlist' : 'live'

export const siteConfig = {
  // One date for the whole site. Shown in the footer as "Last updated".
  lastUpdated: '2026-12-03',

  // ── Free kit ────────────────────────────────────────────────────────────
  kit: {
    name: 'Build and Pitch Your First AI Website',
    shortName: 'the free kit',
    // [DAVID: replace /public/kit-preview.svg with a real mockup, same name or update here]
    previewImage: '/kit-preview.svg',
    previewAlt: 'Preview of the Build and Pitch Your First AI Website kit',
    // Optional: a direct link to the kit (Google Drive, Notion, PDF).
    // If set, the thank-you page shows a download button as well as the email note.
    // [DAVID: paste the kit URL here, or leave empty if your email tool delivers it]
    deliveryUrl: '' as string,
    contents: [
      {
        title: 'A finished example website',
        body: 'A real small-business site I built with AI, so you can see the standard you are aiming for.',
      },
      {
        title: 'The brief',
        body: 'The one-page client brief I worked from, ready to copy for your own first project.',
      },
      {
        title: 'The exact prompts',
        body: 'Every prompt I used, in order, including the ones that needed fixing and why.',
      },
      {
        title: 'Real time and cost',
        body: 'How many hours it took, what each tool cost and where the time actually went.',
      },
      {
        title: 'A sample client pitch',
        body: 'The pitch email and the price I would quote, so you can see how the build turns into an offer.',
      },
    ],
  },

  // ── Videos (placeholders) ───────────────────────────────────────────────
  // [DAVID: swap these for real video URLs]
  featuredVideoUrl: 'https://www.youtube.com/watch?v=REPLACE_WITH_BUILD_VIDEO_ID',
  thanksNextVideo: {
    title: 'Watch next: a full build from brief to pitch',
    url: 'https://www.youtube.com/watch?v=REPLACE_WITH_NEXT_VIDEO_ID',
  },
  // Sample lesson for /course in live mode. Use the YouTube embed form:
  // https://www.youtube-nocookie.com/embed/VIDEO_ID
  sampleLessonEmbedUrl: '' as string,

  // ── Legal ───────────────────────────────────────────────────────────────
  // Who runs the site, as shown on the privacy policy and terms.
  // [DAVID: confirm, and add a company name or postal address if you trade through one]
  legal: {
    // The business behind the site: David's freelance (sole trader) business in Portugal.
    // [DAVID: Portuguese law asks for your full name as registered with Finanças]
    operator: 'David dos Santos',
    businessType: 'freelance sole trader',
    tradingName: 'AI Money Maniac',
    country: 'Portugal',
    // [DAVID: required by EU/Portuguese e-commerce law. Business postal address (as registered with Finanças)]
    address: '' as string,
    // [DAVID: your NIF / VAT number (e.g. PT123456789). Required on the site if you sell online]
    taxId: '' as string,
    // [DAVID: a contact phone number. Portuguese e-commerce law expects one alongside the email]
    phone: '' as string,
    supervisoryAuthority: 'the Comissão Nacional de Proteção de Dados (CNPD) in Portugal',
    // Date shown on all legal pages. Update when you change any of them.
    lastUpdated: 'December 3, 2026',
    // Name of the email tool, for the privacy policy. [DAVID: e.g. 'Kit', 'MailerLite']
    emailProviderName: 'our email marketing provider',
  },


  // ── Instructor photo ────────────────────────────────────────────────────
  // [DAVID: add your photo at /public/david.jpg]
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
