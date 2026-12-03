'use client'

import { usePathname } from 'next/navigation'
import { KitSignupBox } from '@/components/kit-signup-box'

// Pages where a footer opt-in would be redundant or out of place.
// Also hidden where the page already ends with its own kit sign-up box.
const HIDDEN_PREFIXES = ['/free-kit', '/sponsors', '/start-here', '/verdicts', '/tools', '/about', '/dashboard', '/course/module', '/certificate', '/login', '/signup', '/purchase']

export function FooterSignup() {
  const pathname = usePathname() || '/'
  if (HIDDEN_PREFIXES.some(p => pathname.startsWith(p))) return null
  return (
    <div className="mb-10">
      <KitSignupBox formLocation="footer" heading="Get the free kit" />
    </div>
  )
}
