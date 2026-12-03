import { SignupForm } from '@/components/signup-form'
import { siteConfig } from '@/lib/site-config'

interface KitSignupBoxProps {
  formLocation: string
  heading?: string
  body?: string
  className?: string
}

/** Reusable compact kit opt-in: heading, one line of copy and a one-row form. */
export function KitSignupBox({
  formLocation,
  heading = `Free kit: ${siteConfig.kit.name}`,
  body = 'The brief template, 7 copy-paste prompts, time and cost estimates, pricing ranges, a pitch and proposal, objection handling and a delivery checklist.',
  className = '',
}: KitSignupBoxProps) {
  return (
    <section
      aria-label="Get the free kit"
      className={`rounded-2xl border border-green-500/30 bg-gradient-to-br from-green-500/10 to-gray-900 p-6 sm:p-8 ${className}`}
    >
      <h2 className="text-xl font-bold text-white sm:text-2xl">{heading}</h2>
      <p className="mt-2 mb-5 max-w-2xl text-sm text-gray-300 sm:text-base">{body}</p>
      <SignupForm variant="compact" formLocation={formLocation} />
    </section>
  )
}
