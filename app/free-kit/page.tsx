import type { Metadata } from 'next'
import Image from 'next/image'
import { siteConfig } from '@/lib/site-config'
import { SignupForm } from '@/components/signup-form'

export const metadata: Metadata = {
  title: 'Free kit: Build and Pitch Your First AI Website',
  description:
    'A free 16-page kit: client brief template, 7 copy-paste prompts, time and cost estimates, pricing ranges, a cold pitch and proposal, objection handling and a delivery checklist.',
  alternates: { canonical: '/free-kit' },
  openGraph: {
    title: 'Free kit: Build and Pitch Your First AI Website',
    description: 'The brief, the prompts, the real numbers and the pitch for your first AI website client.',
    url: '/free-kit',
    images: [{ url: '/free-kit/kit-cover.png', width: 794, height: 1123, alt: 'Free kit cover' }],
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
      <section className="mx-auto grid max-w-6xl gap-10 px-4 pt-14 pb-16 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:pt-20">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-green-400">Free kit · {kit.pdfPages}-page PDF</p>
          <h1 className="mb-5 text-4xl font-extrabold leading-tight text-white sm:text-5xl">{kit.name}</h1>
          <p className="mb-8 text-lg leading-relaxed text-gray-300">
            The process I&apos;d follow to land a first paying website client: what to ask, the prompts to run, what it really
            costs in time and tools, what to charge, how to pitch it and how to hand it over properly.
          </p>

          <div id="signup" className="rounded-2xl border border-green-500/30 bg-gray-900 p-6">
            <h2 className="mb-1 text-lg font-bold text-white">Send me the kit</h2>
            <p className="mb-5 text-sm text-gray-400">It arrives by email in a few minutes.</p>
            <SignupForm formLocation="free-kit-page" />
          </div>
        </div>

        <div className="flex items-start justify-center">
          <Image
            src={kit.preview.src}
            alt={kit.preview.alt}
            width={kit.preview.width}
            height={kit.preview.height}
            priority
            className="h-auto w-full max-w-[340px] rounded-xl border border-gray-700 shadow-2xl shadow-green-500/10"
          />
        </div>
      </section>

      <section className="border-t border-gray-800 bg-gray-900/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="mb-8 text-2xl font-bold text-white sm:text-3xl">What&apos;s inside</h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {kit.contents.map(item => (
              <li key={item.title} className="flex items-start gap-3 rounded-xl border border-gray-800 bg-gray-900 p-5">
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-green-400" />
                <div>
                  <h3 className="font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-400">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-gray-800">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <h2 className="mb-6 text-2xl font-bold text-white">Who it&apos;s for</h2>
          <ul className="list-disc space-y-3 pl-5 text-gray-300">
            <li>Freelancers and creators who want to find out whether an AI-built website is something they can charge for.</li>
            <li>People who have watched the tools on YouTube and want one complete process to follow, start to finish.</li>
            <li>Anyone who wants realistic numbers (hours, tool costs, typical prices) before they pitch a client.</li>
          </ul>
          <p className="mt-6 text-sm text-gray-500">
            No income promises. Time, cost and pricing figures are estimates and typical ranges. What you earn depends on your
            clients, your market and your work.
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
