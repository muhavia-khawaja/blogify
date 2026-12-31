import Link from 'next/link'
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Hash,
  Sparkles,
  TrendingUp,
} from 'lucide-react'

import AdBanner from '@/components/AdBanner'
import { getAllTopics } from '@/utils/actions'

export const revalidate = 0

export const metadata = {
  title: 'Explore Topics | Education With Hamza',
  description:
    'Explore educational topics and discover articles, study guides, tips, and insights on Education With Hamza.',
}

function WaveAccent({ centered = false }: { centered?: boolean }) {
  return (
    <svg
      width='44'
      height='8'
      viewBox='0 0 44 8'
      fill='none'
      aria-hidden='true'
      className={`mt-1.5 text-katen-primary ${centered ? 'mx-auto' : ''}`}
    >
      <path
        d='M1 6.5C4.5 1.5 8 1.5 11.5 6.5C15 1.5 18.5 1.5 22 6.5C25.5 1.5 29 1.5 32.5 6.5C36 1.5 39.5 1.5 43 6.5'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
      />
    </svg>
  )
}

function TopicMark({ slug }: { slug?: string }) {
  const key = (slug || '').toLowerCase()

  if (key.includes('math')) {
    return (
      <svg
        viewBox='0 0 24 24'
        className='h-5 w-5'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
        aria-hidden='true'
      >
        <path d='M4 19L10 5l6 14' />
        <path d='M6.5 14h7' />
        <circle cx='19' cy='7' r='1.5' />
      </svg>
    )
  }

  if (key.includes('phys')) {
    return (
      <svg
        viewBox='0 0 24 24'
        className='h-5 w-5'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        aria-hidden='true'
      >
        <circle cx='12' cy='12' r='2' fill='currentColor' />
        <ellipse cx='12' cy='12' rx='9.5' ry='4.2' />
        <ellipse
          cx='12'
          cy='12'
          rx='9.5'
          ry='4.2'
          transform='rotate(60 12 12)'
        />
        <ellipse
          cx='12'
          cy='12'
          rx='9.5'
          ry='4.2'
          transform='rotate(-60 12 12)'
        />
      </svg>
    )
  }

  if (key.includes('chem')) {
    return (
      <svg
        viewBox='0 0 24 24'
        className='h-5 w-5'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.9'
        strokeLinecap='round'
        strokeLinejoin='round'
        aria-hidden='true'
      >
        <path d='M9 3h6' />
        <path d='M10 3v6.5L5.5 18a1.5 1.5 0 0 0 1.3 2.2h10.4a1.5 1.5 0 0 0 1.3-2.2L14 9.5V3' />
        <path d='M7.5 15.5h9' />
      </svg>
    )
  }

  if (key.includes('bio')) {
    return (
      <svg
        viewBox='0 0 24 24'
        className='h-5 w-5'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.9'
        strokeLinecap='round'
        strokeLinejoin='round'
        aria-hidden='true'
      >
        <path d='M12 20V4' />
        <path d='M7 7c2.5 2 7.5 2 10 0' />
        <path d='M7 12c2.5-2 7.5-2 10 0' />
        <path d='M7 17c2.5 2 7.5 2 10 0' />
      </svg>
    )
  }

  if (key.includes('comp') || key.includes('code') || key.includes('it')) {
    return (
      <svg
        viewBox='0 0 24 24'
        className='h-5 w-5'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
        aria-hidden='true'
      >
        <polyline points='16 18 22 12 16 6' />
        <polyline points='8 6 2 12 8 18' />
      </svg>
    )
  }

  return <Hash size={20} />
}

export default async function TopicsPage() {
  const rawTopics = await getAllTopics()
  const topics = Array.isArray(rawTopics) ? rawTopics : []
  const adSlot = process.env.NEXT_PUBLIC_ADSENSE_SLOT

  return (
    <div className='min-h-screen bg-white text-katen-navy'>
      <section className='border-b border-katen-border bg-white'>
        <div className='mx-auto max-w-[1180px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14'>
          <div className='inline-flex items-center gap-2 rounded-full bg-katen-surface px-3.5 py-1.5 text-[11px] font-semibold text-katen-primary'>
            <Sparkles size={13} />
            <span>Explore</span>
          </div>

          <h1 className='mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-katen-navy sm:text-4xl lg:text-5xl'>
            Explore topics
          </h1>
          <WaveAccent />

          <p className='mt-4 max-w-2xl text-sm leading-relaxed text-katen-body sm:text-base'>
            Find subjects you&apos;re interested in and discover articles,
            explanations, study tips, and ideas from the Education With Hamza
            community.
          </p>

          <div className='mt-7 flex flex-wrap items-center gap-3'>
            <div className='inline-flex items-center gap-2 rounded-full bg-katen-gradient px-4 py-2 text-xs font-semibold text-white shadow-katen-btn'>
              <Hash size={14} />
              {topics.length} {topics.length === 1 ? 'topic' : 'topics'}
            </div>

            <div className='inline-flex items-center gap-2 rounded-full border border-katen-border bg-katen-surface px-4 py-2 text-xs font-semibold text-katen-navy'>
              <BookOpen size={14} className='text-katen-primary' />
              Learn something new
            </div>
          </div>
        </div>
      </section>

      <main className='mx-auto max-w-[1180px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12'>
        {topics.length === 0 ? (
          <EmptyTopics />
        ) : (
          <div className='space-y-8'>
            <div className='flex items-end justify-between gap-4'>
              <div>
                <h2 className='text-xl font-extrabold text-katen-navy'>
                  All topics
                </h2>
                <WaveAccent />
                <p className='mt-2 text-sm text-katen-body'>
                  Browse by subject
                </p>
              </div>

              <div className='hidden items-center gap-2 rounded-full border border-katen-border bg-white px-4 py-2 text-xs font-semibold text-katen-body sm:flex'>
                <TrendingUp size={14} className='text-katen-primary' />
                Start exploring
              </div>
            </div>

            <div className='grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
              {topics.map((topic: any) => (
                <Link
                  key={topic.id}
                  href={`/topics/${topic.slug}`}
                  className='group relative overflow-hidden rounded-2xl border border-katen-border bg-white p-6 shadow-katen-card transition-all duration-300 hover:-translate-y-1 hover:border-katen-primary/35 hover:shadow-xl'
                >
                  {/* Decorative SVG corner ring */}
                  <svg
                    viewBox='0 0 120 120'
                    aria-hidden='true'
                    className='pointer-events-none absolute -right-7 -top-7 h-28 w-28 text-katen-primary/10 transition-transform duration-500 group-hover:scale-125 group-hover:text-katen-primary/15'
                  >
                    <circle
                      cx='60'
                      cy='60'
                      r='44'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='14'
                      strokeDasharray='12 8'
                    />
                  </svg>

                  <div className='relative'>
                    <div className='flex items-start justify-between'>
                      <div className='flex h-12 w-12 items-center justify-center rounded-2xl bg-katen-surface text-katen-primary transition-all duration-300 group-hover:bg-katen-gradient group-hover:text-white group-hover:shadow-katen-btn'>
                        <TopicMark slug={topic.slug} />
                      </div>

                      <span className='flex h-8 w-8 items-center justify-center rounded-full border border-katen-border text-katen-body transition-all duration-300 group-hover:translate-x-0.5 group-hover:border-katen-primary/30 group-hover:text-katen-primary'>
                        <ChevronRight size={16} />
                      </span>
                    </div>

                    <h3 className='mt-5 text-lg font-extrabold text-katen-navy transition-colors duration-200 group-hover:text-katen-primary'>
                      {topic.name}
                    </h3>

                    <p className='mt-1.5 line-clamp-2 text-sm leading-relaxed text-katen-body'>
                      Discover articles, notes, and guides about {topic.name}.
                    </p>

                    <div className='mt-5 flex items-center justify-between border-t border-katen-border pt-4 text-xs font-semibold text-katen-primary'>
                      <span className='inline-flex items-center gap-1.5'>
                        Explore topic
                        <ArrowRight
                          size={14}
                          className='transition-transform duration-200 group-hover:translate-x-1'
                        />
                      </span>

                      {typeof topic._count?.articles === 'number' && (
                        <span className='rounded-full bg-katen-surface px-2.5 py-0.5 text-[11px] text-katen-body'>
                          {topic._count.articles} posts
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {adSlot && (
              <div className='rounded-2xl border border-katen-border bg-white p-4 shadow-katen-card'>
                <p className='mb-2 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-katen-body'>
                  Sponsored
                </p>
                <AdBanner adSlot={adSlot} />
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}

function EmptyTopics() {
  return (
    <div className='mx-auto flex min-h-[400px] max-w-xl flex-col items-center justify-center rounded-2xl border border-katen-border bg-white px-6 py-14 text-center shadow-katen-card'>
      <div className='flex h-16 w-16 items-center justify-center rounded-full bg-katen-gradient text-white shadow-katen-btn'>
        <Hash size={26} />
      </div>

      <h2 className='mt-5 text-xl font-extrabold text-katen-navy'>
        No topics available
      </h2>
      <WaveAccent centered />

      <p className='mt-3 max-w-md text-sm leading-relaxed text-katen-body'>
        Topics will appear here once they are created.
      </p>

      <Link
        href='/latest'
        className='group mt-7 inline-flex items-center gap-2 rounded-full bg-katen-gradient px-6 py-3 text-xs font-semibold text-white shadow-katen-btn transition-all duration-200 hover:-translate-y-0.5 hover:bg-katen-gradient-hover'
      >
        Browse latest
        <ArrowRight
          size={14}
          className='transition-transform duration-200 group-hover:translate-x-0.5'
        />
      </Link>
    </div>
  )
}
