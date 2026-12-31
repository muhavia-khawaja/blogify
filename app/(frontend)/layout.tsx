import React from 'react'
import type { Metadata } from 'next'
import LayoutShell from '@/components/LayoutShell'
import { saveSubscriptionAction } from '@/utils/actions'

export const metadata: Metadata = {
  title: 'Education With Hamza',
  description:
    'Thoughtful articles, practical insights, and stories for curious learners.',
  robots: { index: true, follow: true },
}

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <LayoutShell adSlot={process.env.NEXT_PUBLIC_ADSENSE_SLOT}>
      {children}
    </LayoutShell>
  )
}
