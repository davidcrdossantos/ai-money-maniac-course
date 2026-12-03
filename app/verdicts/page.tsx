import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllVerdicts } from '@/lib/verdicts'
import { KitSignupBox } from '@/components/kit-signup-box'

export const metadata: Metadata = {
  title: 'Tool Verdicts',
  description:
    'Honest AI tool verdicts: who each tool is for, what it really costs, what worked, what annoyed me and a score out of 10. Sponsored verdicts are labeled.',
  alternates: { canonical: '/verdicts' },
}

export default function VerdictsPage() {
  const verdicts = getAllVerdicts()
  return (
    <div className="bg-gray-950 text-gray-100">
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-10 sm:px-6">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-green-400">Verdicts</p>
        <h1 className="mb-4 text-4xl font-extrabold text-white sm:text-5xl">AI tools, tested for real work</h1>
        <p className="max-w-2xl text-lg text-gray-300">
          Each verdict covers who the tool is for, what it really costs, what worked, what annoyed me, alternatives and a score
          out of 10. Sponsored verdicts are always labeled, and I only feature tools I&apos;d actually use.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        {verdicts.length === 0 ? (
          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-8 text-gray-300">
            <h2 className="mb-2 text-xl font-bold text-white">The first verdicts are being written</h2>
            <p className="text-sm text-gray-400">
              Get the free kit below and you&apos;ll hear when they&apos;re published. In the meantime, the builds are on the{' '}
              <a href="https://www.youtube.com/@AI-MoneyManiac" target="_blank" rel="noopener noreferrer" className="text-green-400 underline">
                YouTube channel
              </a>
              .
            </p>
          </div>
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {verdicts.map(v => (
              <li key={v.slug}>
                <Link
                  href={`/verdicts/${v.slug}`}
                  className="flex h-full flex-col rounded-2xl border border-gray-800 bg-gray-900 p-6 transition-colors hover:border-gray-600"
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium uppercase tracking-wider text-gray-500">{v.category}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                        v.sponsored ? 'bg-amber-500/20 text-amber-300' : 'bg-gray-700/60 text-gray-300'
                      }`}
                    >
                      {v.sponsored ? 'Sponsored' : 'Independent'}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-white">{v.tool}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-400">{v.summary}</p>
                  <p className="mt-5 text-2xl font-extrabold text-green-400">
                    {v.score}
                    <span className="text-sm font-semibold text-gray-500">/10</span>
                    {!v.published && <span className="ml-3 align-middle text-xs font-semibold text-orange-400">Draft (dev only)</span>}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <KitSignupBox formLocation="verdicts-hub" />
      </div>
    </div>
  )
}
