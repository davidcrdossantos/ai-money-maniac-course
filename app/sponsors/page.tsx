import type { Metadata } from 'next'
import Link from 'next/link'
import { sponsorStats as s } from '@/lib/sponsors-data'
import { courseConfig } from '@/lib/course-config'

export const metadata: Metadata = {
  title: 'Sponsor AI Money Maniac',
  description:
    'Media kit for brands: AI Money Maniac audience and performance stats, past sponsors, formats and the sponsorship policy. Enquire for rates.',
  alternates: { canonical: '/sponsors' },
}

function StatGrid({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {items.map(i => (
        <div key={i.label} className="rounded-xl border border-gray-800 bg-gray-900 p-5">
          <dt className="text-xs uppercase tracking-wider text-gray-500">{i.label}</dt>
          <dd className="mt-2 text-3xl font-extrabold text-white">{i.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function SponsorsPage() {
  const enquireHref = `mailto:${courseConfig.contactEmail}?subject=${encodeURIComponent('Sponsorship enquiry: AI Money Maniac')}`
  const audience = [...s.audience, ...s.audienceExtras]
  return (
    <div className="bg-gray-950 text-gray-100">
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-10 sm:px-6">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-green-400">For brands</p>
        <h1 className="mb-4 text-4xl font-extrabold text-white sm:text-5xl">Sponsor AI Money Maniac</h1>
        <p className="max-w-2xl text-lg text-gray-300">
          Practical AI builds for freelancers and creators: what you can actually build and sell with AI, with real costs and an
          honest verdict.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={enquireHref} className="rounded-xl bg-green-500 px-8 py-4 text-center text-lg font-bold text-black hover:bg-green-400">
            Enquire for rates
          </a>
          <a
            href={s.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-gray-600 px-8 py-4 text-center text-lg font-semibold text-gray-200 hover:border-gray-400 hover:text-white"
          >
            Book on 1stCollab ↗
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-6 sm:px-6">
        <p className="mb-6 text-sm text-gray-400">
          Stats as of <strong className="text-gray-200">{s.asOf}</strong> ({s.sourceNote}) ·{' '}
          <a href={s.channelUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-200">
            {s.channelLabel}
          </a>{' '}
          · {s.platform}
        </p>

        <h2 className="mb-4 text-2xl font-bold text-white">Audience</h2>
        <StatGrid items={audience} />

        <h2 className="mb-4 mt-12 text-2xl font-bold text-white">Long-form videos, last 30 days</h2>
        <StatGrid items={s.longForm30d} />

        <h2 className="mb-4 mt-12 text-2xl font-bold text-white">Shorts, last 30 days</h2>
        <StatGrid items={s.shorts30d} />

        <h2 className="mb-4 mt-12 text-2xl font-bold text-white">Recent videos</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {s.recentVideos.map(v => (
            <li key={`${v.views}-${v.age}`} className="rounded-xl border border-gray-800 bg-gray-900 p-4">
              <p className="text-xl font-bold text-white">{v.views} views</p>
              <p className="text-xs text-gray-500">{v.age}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-gray-500">View counts at the time of export.</p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="mb-4 text-2xl font-bold text-white">Past sponsors and brand partners</h2>
            <ul className="space-y-3">
              {s.pastSponsors.map(p => (
                <li key={`${p.name}-${p.when}`} className="flex items-baseline justify-between gap-4 rounded-xl border border-gray-800 bg-gray-900 p-4">
                  <span className="font-semibold text-white">{p.name}</span>
                  <span className="text-right text-sm text-gray-400">
                    {p.views} · {p.when}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 text-2xl font-bold text-white">Formats</h2>
            <ul className="space-y-3">
              {s.formats.map(f => (
                <li key={f} className="rounded-xl border border-gray-800 bg-gray-900 p-4 font-semibold text-white">
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-gray-400">Rates on request.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-gray-800 bg-gray-900/50">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <h2 className="mb-4 text-2xl font-bold text-white">Sponsorship policy</h2>
          <ul className="list-disc space-y-3 pl-5 text-gray-300">
            <li>Sponsored content is always labeled, and I only feature tools I&apos;d actually use.</li>
            <li>Videos use YouTube&apos;s paid promotion label and a disclosure in the description. Verdict pages show a &quot;Sponsored&quot; label at the top.</li>
            <li>I show the tool in a real build, including what it costs and what it took to get a result.</li>
            <li>No income claims on behalf of a sponsor.</li>
          </ul>
          <p className="mt-6 text-sm text-gray-400">
            Full details in the <Link href="/affiliate-disclosure" className="underline">affiliate and sponsorship disclosure</Link>.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h2 className="mb-3 text-3xl font-bold text-white">Work together</h2>
        <p className="mb-8 text-gray-400">
          Email {courseConfig.contactEmail} with your product, the format you&apos;re interested in and your timing.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <a href={enquireHref} className="rounded-xl bg-green-500 px-8 py-4 text-lg font-bold text-black hover:bg-green-400">
            Enquire for rates
          </a>
          <Link href="/contact" className="rounded-xl border border-gray-600 px-8 py-4 text-lg font-semibold text-gray-200 hover:border-gray-400 hover:text-white">
            Use the contact form
          </Link>
        </div>
      </section>
    </div>
  )
}
