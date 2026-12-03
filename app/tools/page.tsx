import type { Metadata } from 'next'
import Link from 'next/link'
import { toolCategories } from '@/lib/tools-data'
import { KitSignupBox } from '@/components/kit-signup-box'

export const metadata: Metadata = {
  title: 'Tools I Use',
  description: 'The tools behind AI Money Maniac: what I build with, host on, automate with and run the business on, and what each one is for.',
  alternates: { canonical: '/tools' },
}

export default function ToolsPage() {
  const categories = toolCategories.filter(c => c.tools.length > 0)
  const hasAffiliate = categories.some(c => c.tools.some(t => t.affiliate))
  return (
    <div className="bg-gray-950 text-gray-100">
      <section className="mx-auto max-w-4xl px-4 pt-14 pb-8 sm:px-6">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-green-400">Tools</p>
        <h1 className="mb-4 text-4xl font-extrabold text-white sm:text-5xl">The tools I actually use</h1>
        <p className="text-lg text-gray-300">
          My working stack, and what each tool is for. Not a ranking, and nothing here is paid placement.
        </p>
        <p className="mt-4 text-sm text-gray-500">
          {hasAffiliate
            ? 'Links marked "affiliate" may earn me a commission at no extra cost to you. '
            : 'Some links on this site may be affiliate links; they are always marked. '}
          <Link href="/affiliate-disclosure" className="underline hover:text-gray-300">
            Affiliate disclosure
          </Link>
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
        {categories.map(cat => (
          <div key={cat.name} className="mt-10">
            <h2 className="mb-4 text-xl font-bold text-white">{cat.name}</h2>
            <ul className="divide-y divide-gray-800 rounded-2xl border border-gray-800 bg-gray-900">
              {cat.tools.map(t => (
                <li key={t.name} className="flex flex-col gap-1 p-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <div>
                    <a
                      href={t.url}
                      target="_blank"
                      rel={t.affiliate ? 'sponsored noopener noreferrer' : 'noopener noreferrer'}
                      className="font-semibold text-white hover:text-green-400"
                    >
                      {t.name} ↗
                    </a>
                    {t.affiliate && <span className="ml-2 rounded bg-amber-500/20 px-1.5 py-0.5 text-xs font-semibold text-amber-300">affiliate</span>}
                  </div>
                  <p className="text-sm text-gray-400 sm:max-w-md sm:text-right">{t.use}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <div className="mx-auto max-w-4xl px-4 pb-20 sm:px-6">
        <KitSignupBox formLocation="tools" />
      </div>
    </div>
  )
}
