'use client'

// The AI Income Launchpad sales page. Moved here from the old homepage and shown at /course
// to anyone who has not bought the course. Buyers see their lessons instead (see app/course/page.tsx).

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { courseConfig, getActivePriceFormatted, getRegularPriceFormatted, getPricingNote, isOfferActive } from '@/lib/course-config'
import { modules, getTotalLessonCount, getPathFocusLabel } from '@/lib/course-data'
import { COURSE_MODE, siteConfig, learningPaths, getPath, getLastUpdatedLabel } from '@/lib/site-config'
import { SignupForm } from '@/components/signup-form'
import { KitSignupBox } from '@/components/kit-signup-box'

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
    </svg>
  )
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
    </svg>
  )
}

const faqs = [
  {
    q: 'I have no technical background. Can I do this?',
    a: 'Yes. The course assumes basic computer skills and no programming background. Technical ideas are explained in plain English before their technical names are introduced. Optional advanced extensions let more experienced students go further without holding anyone else up.',
  },
  {
    q: 'How is this different from the free YouTube videos?',
    a: 'The channel covers individual tools and builds. The course puts them into a structured program with three paths, step-by-step build demonstrations, exercises, templates and project briefs. You finish with a portfolio, a defined offer and a system for selling and delivering it.',
  },
  {
    q: 'Which tools do I need to pay for?',
    a: 'All core demonstrations have a free-tier option so you can follow along at zero cost. Each module lists a starter budget, a working service budget and an advanced production budget at current prices. You choose the level that fits your situation.',
  },
  {
    q: 'How long does it take? Is it 30 days or 12 to 16 weeks?',
    a: 'Both, in that order. The full program is designed for 12 to 16 weeks at 5 to 8 hours a week, with a slower route if you are busy. Module 9 ends with a 30-day launch sprint, where you take the offer you built and put it in front of real customers. Completing lessons does not guarantee sales or any particular income. That depends on your skills, effort, market, offer and execution.',
  },
  {
    q: 'What if it is not for me?',
    a: `You are covered by a ${courseConfig.refundDays}-day money-back guarantee. See the refund policy for the details, or email ${courseConfig.contactEmail}.`,
  },
  {
    q: 'Can I see the course before I pay?',
    a: siteConfig.sampleLessonEmbedUrl
      ? 'Yes. The curriculum below lists every module and lesson, and you can watch a sample lesson on this page. If you would like to start smaller, the free kit walks through the whole process for one website client.'
      : 'Yes. The curriculum below lists every module and lesson. If you would like to start smaller, the free kit walks through the whole process for one website client.',
  },
]

export function CourseSales() {
  const [openModule, setOpenModule] = useState<string | null>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [loadVideo, setLoadVideo] = useState(false)
  const [checkoutNotice, setCheckoutNotice] = useState<'cancelled' | 'error' | null>(null)

  // Set by /api/checkout when someone comes back from Stripe without paying, or checkout fails
  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get('checkout')
    if (v === 'cancelled' || v === 'error') setCheckoutNotice(v)
  }, [])

  const live = COURSE_MODE === 'live'
  const activePrice = getActivePriceFormatted()
  const regularPrice = getRegularPriceFormatted()
  const pricingNote = getPricingNote()
  const offerActive = isOfferActive()
  const totalLessons = getTotalLessonCount()

  const primaryCta = live ? (
    <Link href="/signup" className="rounded-xl bg-green-500 px-8 py-4 text-center text-lg font-bold text-black transition-colors hover:bg-green-400">
      Start the course ({activePrice})
    </Link>
  ) : (
    <a href="#waitlist" className="rounded-xl bg-green-500 px-8 py-4 text-center text-lg font-bold text-black transition-colors hover:bg-green-400">
      Join the waitlist
    </a>
  )

  return (
    <div className="bg-gray-950 text-gray-100">
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-12 sm:px-6">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-red-400">The course: {courseConfig.productName}</p>
          <h1 className="mb-6 text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            Build, price and sell a real <span className="text-red-400">AI-powered offer</span>.
          </h1>
          <p className="mb-8 text-xl leading-relaxed text-gray-300">
            Choose one of three paths (AI Content, AI Services or AI Products) and work through a 12 to 16 week program that ends in a 30-day launch sprint. No coding background required.
          </p>
          <div className="mb-6 flex flex-col gap-4 sm:flex-row">
            {primaryCta}
            {live && siteConfig.sampleLessonEmbedUrl && (
              <a href="#sample-lesson" className="rounded-xl border border-gray-600 px-8 py-4 text-center text-lg font-semibold text-gray-200 transition-colors hover:border-gray-400 hover:text-white">
                Watch a sample lesson
              </a>
            )}
          </div>
          <p className="text-sm text-gray-400">
            {live
              ? `${pricingNote}. Create your account, then pay securely through Stripe.`
              : 'Enrollment is paused while the next version is finished. Join the waitlist to hear first when it reopens.'}{' '}
            Already enrolled?{' '}
            <Link href="/login" className="underline hover:text-white">
              Log in
            </Link>
            .
          </p>
        </div>
      </section>

      {/* ── Trust strip ──────────────────────────────────────────────── */}
      <section className="border-y border-gray-800 bg-gray-900/50">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 py-5 text-sm text-gray-400 sm:justify-start sm:px-6">
          <span>{modules.length} modules</span>
          <span className="hidden text-gray-700 sm:inline">·</span>
          <span>{totalLessons} lessons</span>
          <span className="hidden text-gray-700 sm:inline">·</span>
          <span>Last updated {getLastUpdatedLabel()}</span>
          <span className="hidden text-gray-700 sm:inline">·</span>
          <span className="font-medium text-green-400">{courseConfig.refundDays}-day money-back guarantee</span>
        </div>
      </section>

      {/* ── Not ready? Kit first ─────────────────────────────────────── */}
      <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <KitSignupBox
          formLocation="course-top"
          heading="Not ready for a course? Start with the free kit."
          body={`${siteConfig.kit.name}: the brief, 7 copy-paste prompts, time and cost estimates, pricing ranges and the pitch, for one website client.`}
        />
      </div>

      {/* ── How it works ─────────────────────────────────────────────── */}
      <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="mb-4 text-3xl font-bold text-white">
          From using AI for answers to <span className="text-red-400">building things customers pay for</span>
        </h2>
        <p className="mb-12 max-w-2xl text-lg text-gray-300">
          {modules.length} modules, three paths and one offer you actually launch. A 30-day launch sprint inside a 12 to 16 week program, at 5 to 8 hours a week, with a slower route for busy schedules.
        </p>
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { step: '01', title: 'Build your foundation', body: 'Module 1 covers how AI works, how to research a market and how to choose a problem worth solving. Every student completes it.' },
            { step: '02', title: 'Choose your path', body: 'Pick AI Content, AI Services or AI Products and go deep on the modules for that path. All modules stay open to you.' },
            { step: '03', title: 'Launch your offer', body: 'Module 9 ends with the 30-day launch sprint. You leave with a portfolio, a defined offer and a system for selling and delivering it.' },
          ].map(({ step, title, body }) => (
            <div key={step} className="rounded-xl border border-gray-800 bg-gray-900 p-6">
              <div className="mb-3 font-mono text-sm font-bold text-red-400">{step}</div>
              <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
              <p className="text-sm leading-relaxed text-gray-400">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Sample lesson + sprint explainer (live mode) ─────────────── */}
      {live && (
        <section id="sample-lesson" className="border-y border-gray-800 bg-gray-900/50">
          <div className={`mx-auto grid gap-10 px-4 py-20 sm:px-6 ${siteConfig.sampleLessonEmbedUrl ? 'max-w-6xl lg:grid-cols-2' : 'max-w-3xl'}`}>
            {siteConfig.sampleLessonEmbedUrl && (
            <div>
              <h2 className="mb-3 text-3xl font-bold text-white">Watch a sample lesson</h2>
              <p className="mb-6 text-gray-400">See exactly how a lesson is taught before you decide.</p>
              <div className="aspect-video overflow-hidden rounded-xl border border-gray-700 bg-gray-900">
                {!loadVideo ? (
                  // Click-to-load: nothing is requested from YouTube until the visitor chooses to play
                  <button
                    type="button"
                    onClick={() => setLoadVideo(true)}
                    className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-gray-300 hover:text-white"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-2xl text-white" aria-hidden>▶</span>
                    <span className="font-semibold">Play the sample lesson</span>
                    <span className="max-w-sm text-xs text-gray-500">Loads the video from YouTube, which may set its own cookies.</span>
                  </button>
                ) : (
                  <iframe
                    src={`${siteConfig.sampleLessonEmbedUrl}${siteConfig.sampleLessonEmbedUrl.includes('?') ? '&' : '?'}autoplay=1`}
                    title="Sample lesson from the course"
                    className="h-full w-full"
                    loading="lazy"
                    allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )}
              </div>
            </div>
            )}
            <div>
              <h2 className="mb-3 text-3xl font-bold text-white">How the 30-day sprint fits the 12 to 16 week program</h2>
              <ol className="mt-6 space-y-5">
                {[
                  { t: 'First 2 weeks: Foundation', b: 'Module 1. Set up your AI workspace, research a market and run a seven-day validation experiment on your first offer idea.' },
                  { t: 'Middle 8 to 10 weeks: Your path', b: 'The modules for your path. Each one ends with a project you can show, test or sell, so your portfolio builds as you go.' },
                  { t: 'Last 4 weeks: The 30-day launch sprint', b: 'Module 9. Refine the offer, start customer conversations, scope pilots, then review what worked and adjust.' },
                ].map(({ t, b }, i) => (
                  <li key={t} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-500/20 font-mono text-sm font-bold text-red-400">{i + 1}</span>
                    <div>
                      <h3 className="font-semibold text-white">{t}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-gray-400">{b}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-sm text-gray-500">Busy? The slower route stretches the same steps over more weeks.</p>
            </div>
          </div>
        </section>
      )}

      {/* ── Three paths ──────────────────────────────────────────────── */}
      <section id="paths" className={live ? '' : 'border-y border-gray-800 bg-gray-900/50'}>
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="mb-3 text-3xl font-bold text-white">Three paths through the same course</h2>
          <p className="mb-12 max-w-2xl text-gray-400">
            All {modules.length} modules are included. Modules 1 and 9 are core to every path. Some modules are shared between two paths.
          </p>
          <div className="grid gap-6 sm:grid-cols-3">
            {learningPaths.map(path => (
              <a key={path.id} href="#curriculum" className={`block rounded-xl border p-6 transition-all hover:brightness-110 ${path.cardClass}`}>
                <span className={`mb-4 inline-block rounded-full px-2 py-1 text-xs font-bold ${path.badgeClass}`}>{path.name}</span>
                <h3 className="mb-2 text-lg font-semibold text-white">{path.title}</h3>
                <p className="mb-4 text-sm text-gray-400">{path.body}</p>
                <p className="font-mono text-xs text-gray-500">Focus: {getPathFocusLabel(path.id)}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── What you will leave with ─────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="mb-3 text-3xl font-bold text-white">What you will leave with</h2>
        <p className="mb-12 max-w-2xl text-gray-400">Each module ends with a project you can show, test or sell.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {modules.map(m => (
            <div key={m.id} className="flex items-start gap-3 rounded-lg border border-gray-800 bg-gray-900 p-4">
              <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-green-400" />
              <span className="text-sm text-gray-300">{m.projectDeliverable}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Curriculum ───────────────────────────────────────────────── */}
      <section id="curriculum" className="border-y border-gray-800 bg-gray-900/50">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="mb-3 text-3xl font-bold text-white">
            {modules.length} modules · {totalLessons} lessons
          </h2>
          <p className="mb-10 max-w-2xl text-gray-400">Expand a module to see its lessons. Tags show which path each module belongs to.</p>

          <div className="space-y-3">
            {modules.map(mod => {
              const isOpen = openModule === mod.id
              return (
                <div key={mod.id} className="overflow-hidden rounded-xl border border-gray-700">
                  <button
                    onClick={() => setOpenModule(prev => (prev === mod.id ? null : mod.id))}
                    aria-expanded={isOpen}
                    className="flex w-full items-start gap-4 bg-gray-900 p-5 text-left transition-colors hover:bg-gray-800/80"
                  >
                    <span className="shrink-0 text-2xl" aria-hidden>
                      {mod.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-gray-500">Module {mod.id}</span>
                        {mod.core ? (
                          <span className="rounded-full bg-gray-700/60 px-2 py-0.5 text-xs font-medium text-gray-300">Core: all paths</span>
                        ) : (
                          mod.paths.map(p => {
                            const path = getPath(p)
                            return (
                              <span key={p} className={`rounded-full px-2 py-0.5 text-xs font-medium ${path.badgeClass}`}>
                                {path.name}
                              </span>
                            )
                          })
                        )}
                      </div>
                      <h3 className="mt-1 text-base font-semibold text-white">{mod.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-gray-400">{mod.outcome}</p>
                      <p className="mt-2 text-xs text-gray-500">{mod.lessons.length} lessons</p>
                    </div>
                    <ChevronDown className={`mt-1 h-5 w-5 shrink-0 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="divide-y divide-gray-800 border-t border-gray-700 bg-gray-950">
                      {mod.lessons.map((lesson, li) => (
                        <div key={lesson.id} className="flex items-start gap-3 px-5 py-3">
                          <span className="mt-0.5 w-5 shrink-0 text-right font-mono text-xs text-gray-600">{li + 1}</span>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm text-gray-200">{lesson.title}</p>
                            <p className="mt-0.5 text-xs text-gray-500">{lesson.description}</p>
                            <p className="mt-1.5 text-xs text-gray-600">
                              {lesson.duration} video{lesson.practiceTime ? ` · ${lesson.practiceTime} practice` : ''}
                            </p>
                          </div>
                        </div>
                      ))}
                      <div className="bg-gray-900/60 px-5 py-3">
                        <p className="text-xs text-gray-500">
                          <span className="font-medium text-gray-400">Project: </span>
                          {mod.projectDeliverable}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Instructor ───────────────────────────────────────────────── */}
      <section id="instructor" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="mb-6 text-3xl font-bold text-white">Who teaches it</h2>
        <div className="flex flex-col items-start gap-8 sm:flex-row">
          <Image
            src={siteConfig.instructorPhoto}
            alt={`Photo of ${courseConfig.founderName}`}
            width={112}
            height={112}
            className="h-28 w-28 shrink-0 rounded-full border-2 border-gray-700 object-cover"
          />
          <div>
            <h3 className="mb-2 text-xl font-semibold text-white">{courseConfig.founderName}</h3>
            <p className="mb-4 leading-relaxed text-gray-300">
              Growth marketer and the creator of AI Money Maniac. Ten years in B2B sales, business development and growth marketing across Africa, Asia and Europe, and a former COO of a venture holding company. He runs an AI automation and lead generation agency alongside the channel.
            </p>
            <Link href="/about" className="font-semibold text-red-400 transition-colors hover:text-red-300">
              More about David
            </Link>
          </div>
        </div>
      </section>

      {/* ── Pricing or waitlist ──────────────────────────────────────── */}
      {live ? (
        <section id="pricing" className="border-y border-gray-800 bg-gray-900/50">
          <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
            {checkoutNotice && (
              <div role="status" className="mb-8 rounded-xl border border-orange-500/40 bg-orange-500/10 p-4 text-sm text-orange-200">
                {checkoutNotice === 'cancelled'
                  ? 'Checkout was cancelled, so you have not been charged. Your account is saved, so you can pick up where you left off.'
                  : `Something went wrong starting checkout. Please try again, or email ${courseConfig.contactEmail}.`}
              </div>
            )}
            <h2 className="mb-3 text-3xl font-bold text-white">One-time price</h2>
            <p className="mb-10 text-gray-400">Lifetime access. Future curriculum updates included.</p>
            <div className="rounded-2xl border border-gray-700 bg-gray-900 p-8">
              <div className="mb-2 flex items-baseline justify-center gap-2">
                <span className="text-5xl font-extrabold text-white">{activePrice}</span>
              </div>
              {offerActive && (
                <p className="mb-6 text-sm font-medium text-orange-400">
                  {courseConfig.offerName} price. Regular price {regularPrice} from{' '}
                  {new Date(courseConfig.offerDeadline).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}.
                </p>
              )}
              <ul className="mb-8 mt-6 space-y-3 text-left">
                {[
                  `${modules.length} modules and ${totalLessons} lessons`,
                  'Three paths: AI Content, AI Services and AI Products',
                  'Project templates, worksheets and resources',
                  'Lifetime access and future curriculum updates',
                  `${courseConfig.refundDays}-day money-back guarantee`,
                ].map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-green-400" />
                    <span className="text-sm text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/signup" className="block w-full rounded-xl bg-green-500 py-4 text-center text-lg font-bold text-black transition-colors hover:bg-green-400">
                Start the course ({activePrice})
              </Link>
              <p className="mt-4 text-xs text-gray-500">Create your account, then pay securely through Stripe. One payment, no subscription.</p>
            </div>
            <div className="mt-6 rounded-xl border border-gray-800 p-4 text-sm leading-relaxed text-gray-500">
              <strong className="text-gray-400">Earnings disclaimer:</strong> {courseConfig.earningsDisclaimer}
            </div>
          </div>
        </section>
      ) : (
        <section id="waitlist" className="border-y border-gray-800 bg-gray-900/50">
          <div className="mx-auto max-w-xl px-4 py-20 sm:px-6">
            <h2 className="mb-3 text-center text-3xl font-bold text-white">Join the course waitlist</h2>
            <p className="mb-8 text-center text-gray-400">
              Enrollment is paused while the next version is finished. Leave your details and you will hear first when it reopens. Existing students keep full access.
            </p>
            <SignupForm
              list="course-waitlist"
              formLocation="course-waitlist"
              successMessage="You are on the course waitlist. I will email you when enrollment reopens."
            />
          </div>
        </section>
      )}

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <h2 className="mb-10 text-3xl font-bold text-white">Common questions</h2>
        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openFaq === i
            return (
              <div key={faq.q} className="overflow-hidden rounded-xl border border-gray-700">
                <button
                  onClick={() => setOpenFaq(prev => (prev === i ? null : i))}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 bg-gray-900 p-5 text-left transition-colors hover:bg-gray-800/80"
                >
                  <span className="font-medium text-white">{faq.q}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="bg-gray-950 px-5 pb-5 pt-2">
                    <p className="text-sm leading-relaxed text-gray-400">{faq.a}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 pb-20 text-center sm:px-6">
        <h2 className="mb-4 text-3xl font-bold text-white">
          Ready to build something <span className="text-red-400">customers will pay for</span>?
        </h2>
        <p className="mx-auto mb-8 max-w-xl text-gray-400">
          {live ? pricingNote : 'Join the waitlist and you will hear first when enrollment reopens.'}
        </p>
        <div className="flex justify-center">{primaryCta}</div>
      </section>
    </div>
  )
}
