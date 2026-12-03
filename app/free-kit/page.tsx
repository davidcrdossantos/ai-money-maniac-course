import type { Metadata } from 'next'
import Image from 'next/image'
import { siteConfig } from '@/lib/site-config'
import { SignupForm } from '@/components/signup-form'

export const metadata: Metadata = {
  title: 'Free kit: Build and Pitch Your First AI Website',
  description:
    'A finished example website, the client brief, the exact prompts, the real time and cost, and a sample client pitch. Free from AI Money Maniac.',
  alternates: { canonical: '/free-kit' },
  openGraph: {
    title: 'Free kit: Build and Pitch Your First AI Website',
    description: 'One complete AI website build: the brief, the prompts, the real cost and the client pitch.',
    url: '/free-kit',
  },
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
    </svg>
  )
}

export default function FreeKitPage() {
  const { kit } = siteConfig
  return (
    <div className="bg-gray-950 text-gray-100">
      <section className="mx-auto grid max-w-6xl gap-10 px-4 pt-14 pb-16 sm:px-6 lg:grid-cols-2 lg:pt-20">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-green-400">Free kit</p>
          <h1 className="mb-5 text-4xl font-extrabold leading-tight text-white sm:text-5xl">{kit.name}</h1>
          <p className="mb-8 text-lg leading-relaxed text-gray-300">
            One real build, start to finish. The brief I worked from, every prompt I used, how long it took, what it cost and the pitch I would send a client. Copy the process for your first project.
          </p>

          <div id="signup" className="rounded-2xl border border-green-500/30 bg-gray-900 p-6">
            <h2 className="mb-1 text-lg font-bold text-white">Send me the kit</h2>
            <p className="mb-5 text-sm text-gray-400">It arrives by email in a few minutes.</p>
            <SignupForm formLocation="free-kit-page" />
          </div>
        </div>

        <div className="space-y-6">
          <Image
            src={kit.previewImage}
            alt={kit.previewAlt}
            width={640}
            height={480}
            priority
            className="h-auto w-full rounded-2xl border border-gray-800"
          />
          <div>
            <h2 className="mb-4 text-xl font-bold text-white">What&apos;s inside</h2>
            <ul className="space-y-4">
              {kit.contents.map(item => (
                <li key={item.title} className="flex items-start gap-3">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-green-400" />
                  <div>
                    <h3 className="font-semibold text-white">{item.title}</h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-gray-400">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-gray-800 bg-gray-900/50">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <h2 className="mb-6 text-2xl font-bold text-white">Who it&apos;s for</h2>
          <ul className="space-y-3 text-gray-300">
            <li>Freelancers and creators who want to see whether an AI-built website is good enough to charge for.</li>
            <li>People who have watched the tools on YouTube and want one complete, honest example to follow.</li>
            <li>Anyone who wants the real numbers (time, tool costs, a sensible price) before they pitch a client.</li>
          </ul>
          <p className="mt-6 text-sm text-gray-500">
            No income promises. The kit shows one build and what I would charge for it. What you earn depends on your clients, your market and your work.
          </p>
          <a
            href="#signup"
            className="mt-8 inline-block rounded-xl bg-green-500 px-8 py-4 text-lg font-bold text-black transition-colors hover:bg-green-400"
          >
            Get the free kit
          </a>
        </div>
      </section>
    </div>
  )
}
