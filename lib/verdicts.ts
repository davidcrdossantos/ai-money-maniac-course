// lib/verdicts.ts
// Tool verdicts are Markdown files with front matter in content/verdicts/.
// One file = one page at /verdicts/<file-name>. See content/verdicts/_example-verdict.md.
// Only files with `published: true` appear on the live site (drafts show in development only).

import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const DIR = path.join(process.cwd(), 'content', 'verdicts')

export interface Alternative {
  name: string
  note?: string
  url?: string
}

export interface Verdict {
  slug: string
  tool: string
  category: string
  score: number
  published: boolean
  date: string
  summary: string
  sponsored: boolean
  sponsorNote: string
  toolUrl: string
  affiliate: boolean
  youtubeId: string
  whoFor: string[]
  notFor: string[]
  realCost: string[]
  worked: string[]
  annoyed: string[]
  alternatives: Alternative[]
}

const list = (v: unknown): string[] => (Array.isArray(v) ? v.map(String).filter(Boolean) : [])
const str = (v: unknown): string => (v === undefined || v === null ? '' : v instanceof Date ? v.toISOString().slice(0, 10) : String(v))

function parse(file: string): Verdict {
  const slug = file.replace(/\.md$/, '')
  const { data } = matter(fs.readFileSync(path.join(DIR, file), 'utf8'))
  const score = Math.max(0, Math.min(10, Number(data.score) || 0))
  return {
    slug,
    tool: str(data.tool) || slug,
    category: str(data.category),
    score,
    published: data.published === true && !slug.startsWith('_'),
    date: str(data.date),
    summary: str(data.summary),
    sponsored: data.sponsored === true,
    sponsorNote: str(data.sponsor_note),
    toolUrl: str(data.tool_url),
    affiliate: data.affiliate === true,
    youtubeId: str(data.youtube_id),
    whoFor: list(data.who_for),
    notFor: list(data.not_for),
    realCost: list(data.real_cost),
    worked: list(data.worked),
    annoyed: list(data.annoyed),
    alternatives: Array.isArray(data.alternatives)
      ? data.alternatives.filter((a: any) => a && a.name).map((a: any) => ({ name: str(a.name), note: str(a.note), url: str(a.url) }))
      : [],
  }
}

const showDrafts = () => process.env.NODE_ENV !== 'production'

export function getAllVerdicts(): Verdict[] {
  if (!fs.existsSync(DIR)) return []
  return fs
    .readdirSync(DIR)
    .filter(f => f.endsWith('.md'))
    .map(parse)
    .filter(v => v.published || showDrafts())
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function getPublishedVerdicts(): Verdict[] {
  return getAllVerdicts().filter(v => v.published)
}

export function getVerdict(slug: string): Verdict | null {
  if (!/^[a-z0-9_-]+$/i.test(slug)) return null
  const file = `${slug}.md`
  if (!fs.existsSync(path.join(DIR, file))) return null
  const v = parse(file)
  return v.published || showDrafts() ? v : null
}
