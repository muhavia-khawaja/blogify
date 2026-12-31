'use client'

import React from 'react'
import { usePathname } from 'next/navigation'
import Navbar from '@/components/Navbar'
import ActionToast from '@/components/ActionToast'
import AdBanner from '@/components/AdBanner'

const AUTH_ROUTES = ['/login', '/signup', '/write']

export default function LayoutShell({
  children,
  adSlot,
}: {
  children: React.ReactNode
  adSlot?: string
}) {
  const pathname = usePathname()
  const isAuthPage = AUTH_ROUTES.some(
    (route) => pathname === route || pathname?.startsWith(`${route}/`),
  )

  if (isAuthPage) {
    return (
      <>
        <ActionToast />
        {children}
      </>
    )
  }

  return (
    <div className='min-h-screen bg-white text-katen-navy'>
      <Navbar />
      <ActionToast />

      <main className='min-h-screen pt-20 pb-24 md:pb-10'>
        <AdBanner
          adSlot={adSlot}
          className='mx-auto max-w-6xl px-4 pt-4 sm:px-6 lg:px-8'
        />
        {children}
      </main>
    </div>
  )
}
