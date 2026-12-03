import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getVerdict } from '@/lib/verdicts'
import { KitSignupBox } from '@/components/kit-signup-box'
import { YouTubeEmbed } from '@/components/youtube-embed'

type Props = { params: { slug: string } }

export function generateMetadata({ params }: Props): Metadata {
  const v = getVerdict(params.slug)
  if (!v) return { title: 'Verdict not found', robots: { index: false } }
  return {
    title: `${v.tool} verdict: ${v.score}/10`,
    description: v.summary.slice(0, 155),
    alternates: { canonical: `/verdicts/${v.slug}` },
    robots: v.published ? undefined : { index: false, follow: false },
  }
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 text-gray-300">
      {items.map(i => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="mb-4 text-2xl font-bold text-white">{title}</h2>
      {children}
    </section>
  )
}

export default function VerdictPage({ params }: Props) {
  const v = getVerdict(params.slug)
  if (!v) notFound()

  const dateLabel = v.date
    ? new Date(`${v.date}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
    : ''

  return (
    <div className="bg-gray-950 text-gray-100">
      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        {/* Disclosure first: sponsored or independent */}
        <div
          className={`mb-8 rounded-xl border p-4 text-sm ${
            v.sponsored ? 'border-amber-500/40 bg-amber-500/10 text-amber-100' : 'border-gray-700 bg-gray-900 text-gray-300'
          }`}
        >
          <strong className="mr-1">{v.sponsored ? 'Sponsored.' : 'Independent.'}</strong>
          {v.sponsored
            ? `This verdict is part of a paid partnership with ${v.tool}. Sponsored content is always labeled, and I only feature tools I'd actually use.`
            : `Nobody paid for this review.`}{' '}
          {v.sponsorNote}{' '}
          <Link href="/affiliate-disclosure" className="underline">
            How sponsorships work
          </Link>
        </div>

        <p className="mb-2 text-sm text-gray-500">
          <Link href="/verdicts" className="hover:text-gray-300">
            Verdicts
          </Link>{' '}
          · {v.category}
          {dateLabel && ` · Tested ${dateLabel}`}
        </p>
        <h1 className="mb-4 text-4xl font-extrabold text-white sm:text-5xl">{v.tool}</h1>
        <div className="mb-6 flex items-center gap-4">
          <p className="text-5xl font-extrabold text-green-400">
            {v.score}
            <span className="text-xl font-semibold text-gray-500">/10</span>
          </p>
          {!v.published && <span className="rounded bg-orange-500/20 px-2 py-1 text-xs font-bold text-orange-300">Draft: not live</span>}
        </div>
        <p className="text-lg leading-relaxed text-gray-300">{v.summary}</p>
        <p className="mt-4 text-sm text-gray-500">
          New here?{' '}
          <Link href="/free-kit" className="font-semibold text-green-400 underline">
            Get the free kit: Build and Pitch Your First AI Website
          </Link>
        </p>

        {v.youtubeId && (
          <div className="mt-8">
            <YouTubeEmbed videoId={v.youtubeId} title={`${v.tool} test video`} />
          </div>
        )}

        {(v.whoFor.length > 0 || v.notFor.length > 0) && (
          <Section title="Who it's for">
            {v.whoFor.length > 0 && <List items={v.whoFor} />}
            {v.notFor.length > 0 && (
              <>
                <h3 className="mb-2 mt-5 font-semibold text-white">Not a good fit for</h3>
                <List items={v.notFor} />
              </>
            )}
          </Section>
        )}

        {v.realCost.length > 0 && (
          <Section title="Real cost">
            <List items={v.realCost} />
            <p className="mt-3 text-xs text-gray-500">Prices change. Check the tool&apos;s pricing page before you buy.</p>
          </Section>
        )}

        {v.worked.length > 0 && (
          <Section title="What worked">
            <List items={v.worked} />
          </Section>
        )}

        {v.annoyed.length > 0 && (
          <Section title="What annoyed me">
            <List items={v.annoyed} />
          </Section>
        )}

        <Section title="Score">
          <p className="text-gray-300">
            <strong className="text-2xl text-green-400">{v.score}/10.</strong> {v.summary}
          </p>
        </Section>

        {v.alternatives.length > 0 && (
          <Section title="Alternatives">
            <ul className="space-y-3">
              {v.alternatives.map(a => (
                <li key={a.name} className="rounded-xl border border-gray-800 bg-gray-900 p-4">
                  <p className="font-semibold text-white">
                    {a.url ? (
                      <a href={a.url} target="_blank" rel="noopener noreferrer" className="hover:text-green-400">
                        {a.name} ↗
                      </a>
                    ) : (
                      a.name
                    )}
                  </p>
                  {a.note && <p className="mt-1 text-sm text-gray-400">{a.note}</p>}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {v.toolUrl && (
          <div className="mt-10">
            <a
              href={v.toolUrl}
              target="_blank"
              rel={v.affiliate ? 'sponsored noopener noreferrer' : 'noopener noreferrer'}
              className="inline-block rounded-xl border border-gray-600 px-6 py-3 font-semibold text-gray-200 hover:border-gray-400 hover:text-white"
            >
              Visit {v.tool} ↗
            </a>
            {v.affiliate && (
              <p className="mt-3 text-xs text-gray-500">
                This is an affiliate link. If you buy through it I may earn a commission, at no extra cost to you.{' '}
                <Link href="/affiliate-disclosure" className="underline">
                  Affiliate disclosure
                </Link>
              </p>
            )}
          </div>
        )}

        <div className="mt-16">
          <KitSignupBox formLocation={`verdict-${v.slug}`} />
        </div>
      </article>
    </div>
  )
}
