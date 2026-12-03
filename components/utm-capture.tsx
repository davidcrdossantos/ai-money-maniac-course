'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { captureUtmFromUrl } from '@/lib/utm'

/** Mounted once in the root layout. Saves utm_* params on any page a visitor lands on. */
export function UtmCapture() {
  const pathname = usePathname()
  useEffect(() => {
    captureUtmFromUrl()
  }, [pathname])
  return null
}
