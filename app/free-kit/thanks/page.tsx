import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/site-config'
import { courseConfig } from '@/lib/course-config'

export const metadata: Metadata = {
  title: 'Check your inbox',
  description: 'Your free kit is on its way.',
  robots: { index: false, follow: false },
}

export default function FreeKitThanksPage() {
  const { kit, thanksNextVideo } = siteConfig
  const nextVideoUrl = thanksNextVideo.url || courseConfig.youtubeUrl
  return (
    <div className="bg-gray-950 text-gray-100">
      <section className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20 text-3xl" aria-hidden>
          ✉️
        </div>
        <h1 className="mb-4 text-4xl font-extrabold text-white">Check your inbox</h1>
        <p className="mb-2 text-lg text-gray-300">
          I&apos;ve sent you an email. Click the confirm button in it and the kit opens straight away.
        </p>
        <p className="mb-8 text-sm text-gray-500">
          Not there in a few minutes? Check your spam or promotions folder, and drag the email to your main inbox so the next one
          lands properly.
        </p>

        <div className="mb-10 rounded-2xl border border-gray-800 bg-gray-900 p-6">
          <p className="mb-4 text-sm text-gray-400">Can&apos;t find the email? Download the kit here instead.</p>
          <a
            href={kit.pdfUrl}
            target="_blank"
            rel="noopener"
            className="inline-block rounded-xl bg-green-500 px-8 py-4 text-lg font-bold text-black transition-colors hover:bg-green-400"
          >
            Download the PDF ({kit.pdfPages} pages)
          </a>
        </div>

        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6 text-left">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-green-400">While you&apos;re here</p>
          <h2 className="mb-3 text-xl font-bold text-white">{thanksNextVideo.title}</h2>
          <a href={nextVideoUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-red-400 transition-colors hover:text-red-300">
            Watch on YouTube ↗
          </a>
        </div>

        <p className="mt-10 text-sm text-gray-500">
          <Link href="/start-here" className="underline hover:text-gray-300">
            New here? Start here
          </Link>
        </p>
      </section>
    </div>
  )
}
