import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { siteConfig } from '@/lib/site-config'
import { courseConfig } from '@/lib/course-config'
import { KitSignupBox } from '@/components/kit-signup-box'

export const metadata: Metadata = {
  title: { absolute: 'AI Money Maniac: AI builds you can actually sell' },
  description:
    'David tests what you can actually build and sell with AI, and shows what it cost, what needed fixing and what he would charge. Get the free build kit.',
  alternates: { canonical: '/' },
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
    </svg>
  )
}

export default function HomePage() {
  return (
    <div className="bg-gray-950 text-gray-100">
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-16 pb-12 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:pt-24">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-green-400">AI Money Maniac</p>
          <h1 className="mb-6 text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            I test what you can actually <span className="text-green-400">build and sell</span> with AI.
          </h1>
          <p className="mb-8 text-xl leading-relaxed text-gray-300">
            You&apos;ll see what it cost, what needed fixing and what I&apos;d charge.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="/free-kit"
              className="rounded-xl bg-green-500 px-8 py-4 text-center text-lg font-bold text-black transition-colors hover:bg-green-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-300"
            >
              Get the free kit
            </Link>
            <a
              href={siteConfig.featuredVideoUrl || courseConfig.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 py-2 text-center font-semibold text-gray-300 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              {siteConfig.featuredVideoUrl ? 'Watch a real build ↗' : 'Watch the builds on YouTube ↗'}
            </a>
          </div>
        </div>
        <Link href="/free-kit" className="block" aria-label={`See what is in ${siteConfig.kit.name}`}>
          <Image
            src={siteConfig.kit.preview.src}
            alt={siteConfig.kit.preview.alt}
            width={siteConfig.kit.preview.width}
            height={siteConfig.kit.preview.height}
            priority
            className="mx-auto h-auto w-full max-w-[300px] rotate-2 rounded-xl border border-gray-700 shadow-2xl shadow-green-500/10 transition-transform hover:rotate-0"
          />
        </Link>
      </section>

      {/* ── Signup below the hero ───────────────────────────────────── */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <KitSignupBox formLocation="home-below-hero" />
      </div>

      {/* ── What's in the kit ────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="mb-3 text-3xl font-bold text-white">What&apos;s in the free kit</h2>
        <p className="mb-10 max-w-2xl text-gray-400">
          {siteConfig.kit.name} is a {siteConfig.kit.pdfPages}-page guide to the whole process, from the first brief to the pitch and the final handover, worked through on one example.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.kit.contents.map(item => (
            <div key={item.title} className="flex items-start gap-3 rounded-xl border border-gray-800 bg-gray-900 p-5">
              <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-green-400" />
              <div>
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-400">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── How I test ───────────────────────────────────────────────── */}
      <section className="border-y border-gray-800 bg-gray-900/50">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="mb-3 text-3xl font-bold text-white">How I test a build</h2>
          <p className="mb-10 max-w-2xl text-gray-400">
            Every build answers one question: could you sell this to a real client? Three things get shown every time.
          </p>
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              { n: '01', t: 'What it cost', b: 'Tool subscriptions, credits and hours. The real total, not the free-trial version.' },
              { n: '02', t: 'What needed fixing', b: 'Where the AI got it wrong, what I had to redo by hand and how long that took.' },
              { n: '03', t: 'What I would charge', b: 'The price I would quote a client for it, and why. Not a promise of what you will earn.' },
            ].map(c => (
              <div key={c.n} className="rounded-xl border border-gray-800 bg-gray-900 p-6">
                <div className="mb-3 font-mono text-sm font-bold text-green-400">{c.n}</div>
                <h3 className="mb-2 text-lg font-semibold text-white">{c.t}</h3>
                <p className="text-sm leading-relaxed text-gray-400">{c.b}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-gray-500">
            Some videos on the channel are sponsored by the tool companies. Those are always labeled as sponsored.
          </p>
        </div>
      </section>

      {/* ── Mid-page signup ──────────────────────────────────────────── */}
      <div className="mx-auto max-w-6xl px-4 pt-20 sm:px-6">
        <KitSignupBox
          formLocation="home-mid"
          heading="Start with one build you can pitch this week"
          body="Get the free kit: the brief template, 7 copy-paste prompts, real time and cost estimates, pricing ranges and a pitch you can send."
        />
      </div>

      {/* ── Want to go deeper? (course, kept small and below the kit) ─ */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex flex-col gap-4 rounded-2xl border border-gray-800 bg-gray-900 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="text-xl font-bold text-white">Want to go deeper?</h2>
            <p className="mt-2 max-w-2xl text-sm text-gray-400">
              {courseConfig.productName} is my full course: a 30-day launch sprint inside a 12 to 16 week program, across three paths (AI Content, AI Services and AI Products).
            </p>
          </div>
          <Link
            href="/course"
            className="shrink-0 rounded-lg border border-gray-600 px-5 py-3 text-center font-semibold text-gray-200 transition-colors hover:border-gray-400 hover:text-white"
          >
            See the course
          </Link>
        </div>
      </section>
    </div>
  )
}
