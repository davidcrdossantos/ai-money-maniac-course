// lib/tools-data.ts
// The tools David actually uses, shown on /tools.
// To add one: copy an entry. Set `url` to an affiliate link only if you also set affiliate: true.
// Remove anything you no longer use. Categories with no tools are hidden.

export interface Tool {
  name: string
  use: string // one line: what I use it for
  url: string
  affiliate?: boolean
}

export interface ToolCategory {
  name: string
  tools: Tool[]
}

export const toolCategories: ToolCategory[] = [
  {
    name: 'Building with AI',
    tools: [
      { name: 'Claude Code', use: 'Writing and changing the code for my sites and tools, including this one.', url: 'https://www.anthropic.com/claude-code' },
      { name: 'GitHub', use: 'Where the code for my sites lives, with every change tracked.', url: 'https://github.com' },
    ],
  },
  {
    name: 'Hosting and websites',
    tools: [
      { name: 'Vercel', use: 'Hosts this site and deploys it automatically when I push code.', url: 'https://vercel.com' },
      { name: 'Netlify', use: 'Hosts my other client and project websites.', url: 'https://www.netlify.com' },
      { name: 'Namecheap', use: 'Domain names and DNS.', url: 'https://www.namecheap.com' },
    ],
  },
  {
    name: 'Automation and outreach',
    tools: [
      { name: 'Make', use: 'Connecting apps together without code: forms, sheets, CRMs and notifications.', url: 'https://www.make.com' },
      { name: 'Instantly', use: 'Cold email campaigns for outreach work.', url: 'https://instantly.ai' },
      { name: 'PhantomBuster', use: 'Collecting and enriching lead lists for outbound.', url: 'https://phantombuster.com' },
      { name: 'Google Sheets', use: 'The simple database behind most of my automations and trackers.', url: 'https://sheets.google.com' },
    ],
  },
  {
    name: 'Research and SEO',
    tools: [
      { name: 'Semrush', use: 'Keyword research and checking how sites perform in search.', url: 'https://www.semrush.com' },
    ],
  },
  {
    name: 'Running the business',
    tools: [
      { name: 'Stripe', use: 'Takes payments for the course.', url: 'https://stripe.com' },
      { name: 'Kit', use: 'My email list and the free kit delivery.', url: 'https://kit.com' },
      { name: 'Resend', use: 'Sends the site’s purchase and contact alerts to my inbox.', url: 'https://resend.com' },
    ],
  },
]
