import Link from 'next/link'
import Image from 'next/image'
import { siteConfig } from '@/lib/site-config'
import { courseConfig } from '@/lib/course-config'
import { KitSignupBox } from '@/components/kit-signup-box'

export default function AboutPage() {
  return (
    <div className="bg-gray-950 text-gray-100">
      <section className="mx-auto max-w-3xl px-4 pt-14 pb-6 sm:px-6">
        <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-center">
          <Image
            src={siteConfig.instructorPhoto}
            alt={`Photo of ${courseConfig.founderName}`}
            width={160}
            height={160}
            priority
            className="h-36 w-36 shrink-0 rounded-full border-2 border-gray-700 object-cover"
          />
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-green-400">About</p>
            <h1 className="text-4xl font-extrabold text-white sm:text-5xl">Hi, I&apos;m David.</h1>
            <p className="mt-3 text-lg text-gray-300">
              I test what you can actually build and sell with AI, and show what it cost, what needed fixing and what I&apos;d charge.
            </p>
          </div>
        </div>
      </section>

      <article
        className="mx-auto max-w-3xl px-4 pb-10 text-gray-300 leading-relaxed sm:px-6
          [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-white
          [&_p]:mb-4 [&_a]:text-green-400 [&_a]:underline [&_strong]:text-white"
      >
        <h2>Where I come from</h2>
        <p>
          I&apos;m a growth marketer. I&apos;ve spent more than ten years in B2B sales, business development and growth marketing across
          Africa, Asia and Europe, including running ads and campaigns for clients in the UK, the US and South Africa. I was COO of a
          venture holding company, and today I co-run an AI automation and lead generation agency alongside this channel.
        </p>
        <p>
          That background shapes how I look at AI. I don&apos;t care much whether a tool is impressive in a demo. I care whether someone
          would pay for what you make with it, what it costs you to make, and how long it takes to get it right.
        </p>

        <h2>Why this site exists</h2>
        <p>
          There&apos;s a lot of noise about making money with AI, and most of it skips the boring parts: the hours, the tool bills, the
          fixes and the pricing. So every build here answers one question: <strong>could you sell this to a real client?</strong> I
          show the build, what it cost, what broke and the price I&apos;d quote, and I&apos;m clear that my price is not a promise of what
          you&apos;ll earn.
        </p>

        <h2>What you can expect from me</h2>
        <ul className="mb-4 list-disc space-y-2 pl-5">
          <li>Real costs: tool plans, credits and hours, not the free-trial version.</li>
          <li>What needed fixing, including the parts the AI got wrong.</li>
          <li>Prices framed as my judgment for that piece of work, never as an income claim.</li>
          <li>Sponsored content is always labeled, and I only feature tools I&apos;d actually use.</li>
        </ul>

        <h2>About sponsorships</h2>
        <p>
          Some videos are paid for by the company whose tool is featured, and some links are affiliate links. That&apos;s part of how the
          channel pays for itself. You&apos;ll always know which is which: sponsored videos carry YouTube&apos;s paid promotion label and a
          note in the description, and sponsored verdicts on this site are labeled at the top. Details are in the{' '}
          <Link href="/affiliate-disclosure">affiliate and sponsorship disclosure</Link>.
        </p>

        <h2>Where to go next</h2>
        <ul className="mb-4 list-disc space-y-2 pl-5">
          <li>
            <Link href="/free-kit">The free kit</Link>: the whole process for a first website client, from brief to pitch.
          </li>
          <li>
            <Link href="/start-here">Start here</Link>: the three paths and the builds to watch first.
          </li>
          <li>
            <Link href="/verdicts">Verdicts</Link>: AI tools tested for real work.
          </li>
          <li>
            <a href={courseConfig.youtubeUrl} target="_blank" rel="noopener noreferrer">
              The YouTube channel
            </a>
            : every build, start to finish.
          </li>
        </ul>
      </article>

      <div className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
        <KitSignupBox formLocation="about" />
      </div>
    </div>
  )
}
