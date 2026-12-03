import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig, learningPaths } from '@/lib/site-config'
import { courseConfig } from '@/lib/course-config'
import { KitSignupBox } from '@/components/kit-signup-box'

export const metadata: Metadata = {
  title: 'Start Here',
  description:
    'New to AI Money Maniac? Start with the free kit, pick a path (AI Content, AI Services or AI Products) and watch the builds that match it.',
  alternates: { canonical: '/start-here' },
}

export default function StartHerePage() {
  return (
    <div className="bg-gray-950 text-gray-100">
      <section className="mx-auto max-w-4xl px-4 pt-14 pb-10 sm:px-6">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-green-400">Start here</p>
        <h1 className="mb-5 text-4xl font-extrabold text-white sm:text-5xl">New here? This is the short version.</h1>
        <p className="text-lg leading-relaxed text-gray-300">
          I&apos;m David. I test what you can actually build and sell with AI, and I show what it cost, what needed fixing and what
          I&apos;d charge. No income promises, no &quot;passive income&quot;. Just builds you can copy and real numbers.
        </p>
        <ol className="mt-10 space-y-6">
          {[
            { n: '1', t: 'Get the free kit', b: `${siteConfig.kit.name}: the full process for a first website client, from brief to pitch.`, href: '/free-kit', cta: 'Get the free kit' },
            { n: '2', t: 'Pick a path', b: 'AI Content, AI Services or AI Products. Pick the one that matches how you want to earn, below.', href: '#paths', cta: 'See the paths' },
            { n: '3', t: 'Check the tools before you pay for them', b: 'Verdicts tell you who a tool is for, what it really costs and what annoyed me.', href: '/verdicts', cta: 'Read the verdicts' },
          ].map(step => (
            <li key={step.n} className="flex gap-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-500/20 font-mono font-bold text-green-400">{step.n}</span>
              <div>
                <h2 className="text-xl font-bold text-white">{step.t}</h2>
                <p className="mt-1 text-gray-400">{step.b}</p>
                <Link href={step.href} className="mt-2 inline-block font-semibold text-green-400 hover:text-green-300">
                  {step.cta} →
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="paths" className="border-y border-gray-800 bg-gray-900/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="mb-3 text-3xl font-bold text-white">Three paths</h2>
          <p className="mb-10 max-w-2xl text-gray-400">Each path has its own builds on the channel. Start with the videos for yours.</p>
          <div className="grid gap-6 md:grid-cols-3">
            {learningPaths.map(path => {
              const videos = siteConfig.startHereVideos[path.id].filter(v => v.url).slice(0, 3)
              return (
                <div key={path.id} className={`flex flex-col rounded-2xl border p-6 ${path.cardClass}`}>
                  <span className={`mb-4 inline-block self-start rounded-full px-2 py-1 text-xs font-bold ${path.badgeClass}`}>{path.name}</span>
                  <h3 className="mb-2 text-lg font-semibold text-white">{path.title}</h3>
                  <p className="mb-5 text-sm text-gray-400">{path.body}</p>
                  {videos.length > 0 ? (
                    <ul className="mt-auto space-y-2">
                      {videos.map(v => (
                        <li key={v.url}>
                          <a href={v.url} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-gray-200 hover:text-white">
                            ▶ {v.title} ↗
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <a
                      href={courseConfig.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto text-sm font-semibold text-gray-200 hover:text-white"
                    >
                      ▶ Watch the builds on YouTube ↗
                    </a>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <KitSignupBox formLocation="start-here" />
        <p className="mt-10 text-center text-sm text-gray-500">
          Want the structured version?{' '}
          <Link href="/course" className="underline hover:text-gray-300">
            See the course
          </Link>
        </p>
      </div>
    </div>
  )
}
