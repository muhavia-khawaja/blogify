import Link from 'next/link'
import {
  ArrowRight,
  BookOpen,
  Clock3,
  Heart,
  MessageCircle,
} from 'lucide-react'

import AdBanner from '@/components/AdBanner'
import { getLatestArticles } from '@/utils/actions'

export const revalidate = 0

export const metadata = {
  title: 'Latest Articles | Education With Hamza',
  description:
    'Discover the latest educational articles, study guides, tips, and insights from Education With Hamza.',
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

function formatDate(date?: Date | string | null) {
  if (!date) return 'Recent'
  const parsed = new Date(date)
  if (Number.isNaN(parsed.getTime())) return 'Recent'

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parsed)
}

function getReadingTime(content?: string | null) {
  if (!content) return 1

  const words = content
    .replace(/<[^>]*>/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length

  return Math.max(1, Math.ceil(words / 200))
}

function getInitials(name?: string | null) {
  if (!name) return 'EW'

  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export default async function LatestPage() {
  const rawArticles = await getLatestArticles()
  const articles = Array.isArray(rawArticles) ? rawArticles : []
  const adSlot = process.env.NEXT_PUBLIC_ADSENSE_SLOT

  return (
    <div className='min-h-screen bg-white text-katen-navy'>
      {/* Page header */}
      <section className='border-b border-katen-border bg-white'>
        <div className='mx-auto max-w-[1180px] px-4 pb-0 pt-8 sm:px-6 lg:px-8'>
          <div className='inline-flex items-center gap-2 rounded-full bg-katen-surface px-3.5 py-1.5 text-[11px] font-semibold text-katen-primary'>
            <Clock3 size={13} />
            <span>Latest</span>
          </div>

          <div className='mt-3 flex flex-col gap-5 pb-8 sm:flex-row sm:items-end sm:justify-between'>
            <div>
              <h1 className='text-3xl font-extrabold tracking-tight text-katen-navy sm:text-4xl'>
                Latest articles
              </h1>
              <WaveAccent />

              <p className='mt-3 max-w-2xl text-sm leading-relaxed text-katen-body sm:text-[15px]'>
                Fresh ideas, study tips, explanations, and educational resources
                from the Education With Hamza community.
              </p>
            </div>

            <Link
              href='/topics'
              className='group inline-flex w-fit items-center gap-2 rounded-full border border-katen-border bg-white px-5 py-2.5 text-xs font-semibold text-katen-navy transition-all duration-200 hover:border-katen-primary/40 hover:bg-katen-surface hover:text-katen-primary'
            >
              Explore topics
              <ArrowRight
                size={14}
                className='transition-transform duration-200 group-hover:translate-x-0.5'
              />
            </Link>
          </div>

          <nav
            aria-label='Feed tabs'
            className='flex items-center gap-2 overflow-x-auto pb-4 sm:gap-3'
          >
            <Link
              href='/for-you'
              className='shrink-0 rounded-full border border-katen-border bg-white px-5 py-2 text-xs font-semibold text-katen-body transition-all duration-200 hover:border-katen-primary/30 hover:bg-katen-surface hover:text-katen-navy sm:text-sm'
            >
              For You
            </Link>

            <Link
              href='/following'
              className='shrink-0 rounded-full border border-katen-border bg-white px-5 py-2 text-xs font-semibold text-katen-body transition-all duration-200 hover:border-katen-primary/30 hover:bg-katen-surface hover:text-katen-navy sm:text-sm'
            >
              Following
            </Link>

            <Link
              href='/latest'
              className='shrink-0 rounded-full bg-katen-gradient px-5 py-2 text-xs font-semibold text-white shadow-katen-btn transition-all duration-200 sm:text-sm'
            >
              Latest
            </Link>
          </nav>
        </div>
      </section>

      {/* Feed + Sidebar */}
      <main className='mx-auto max-w-[1180px] px-4 py-10 sm:px-6 lg:px-8'>
        {articles.length === 0 ? (
          <EmptyState />
        ) : (
          <div className='grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]'>
            <section className='space-y-5'>
              {articles.map((article: any, index: number) => {
                const readingTime = getReadingTime(article.content)
                const authorName = article.user?.name || 'Education With Hamza'
                const image =
                  article.image ||
                  article.coverImage ||
                  article.featuredImage ||
                  null

                return (
                  <div key={article.id} className='space-y-5'>
                    <article className='group rounded-2xl border border-katen-border bg-white p-5 shadow-katen-card transition-all duration-300 hover:-translate-y-1 hover:border-katen-primary/30 hover:shadow-xl sm:p-6'>
                      <div className='flex flex-col-reverse gap-5 sm:flex-row sm:items-center sm:justify-between'>
                        {/* Main content */}
                        <div className='min-w-0 flex-1'>
                          {/* Creator */}
                          <Link
                            href={
                              article.user?.id
                                ? `/profile/${article.user.id}`
                                : '#'
                            }
                            className='mb-3 inline-flex items-center gap-2'
                          >
                            {article.user?.image ? (
                              <img
                                src={article.user.image}
                                alt={authorName}
                                className='h-7 w-7 rounded-full object-cover ring-1 ring-katen-border'
                              />
                            ) : (
                              <div className='flex h-7 w-7 items-center justify-center rounded-full bg-katen-gradient text-[9px] font-bold text-white'>
                                {getInitials(authorName)}
                              </div>
                            )}

                            <span className='text-xs font-semibold text-katen-navy transition-colors group-hover:text-katen-primary'>
                              {authorName}
                            </span>

                            <span className='h-1 w-1 rounded-full bg-katen-border' />

                            <span className='text-xs text-katen-body'>
                              {formatDate(article.createdAt)}
                            </span>
                          </Link>

                          {/* Article title */}
                          <Link href={`/articles/${article.slug}`}>
                            <h2 className='line-clamp-2 text-xl font-extrabold leading-snug tracking-[-0.02em] text-katen-navy transition-colors duration-200 group-hover:text-katen-primary sm:text-2xl'>
                              {article.title}
                            </h2>
                          </Link>

                          {/* Description */}
                          {article.description && (
                            <Link href={`/articles/${article.slug}`}>
                              <p className='mt-2 line-clamp-2 text-sm leading-relaxed text-katen-body'>
                                {article.description}
                              </p>
                            </Link>
                          )}

                          {/* Topics / category */}
                          <div className='mt-4 flex flex-wrap items-center gap-2'>
                            {article.category?.name && (
                              <Link
                                href={`/categories/${article.category.slug}`}
                                className='rounded-full bg-katen-gradient px-3 py-1 text-[11px] font-semibold text-white transition-transform duration-200 hover:scale-[1.02]'
                              >
                                {article.category.name}
                              </Link>
                            )}

                            {article.topics?.slice(0, 2).map((item: any) => (
                              <Link
                                key={item.id}
                                href={`/topics/${item.topic.slug}`}
                                className='rounded-full border border-katen-border bg-katen-surface px-3 py-1 text-[11px] font-medium text-katen-navy transition-colors hover:border-katen-primary/40 hover:text-katen-primary'
                              >
                                {item.topic.name}
                              </Link>
                            ))}

                            <span className='inline-flex items-center gap-1 text-xs text-katen-body'>
                              <Clock3 size={12} />
                              {readingTime} min read
                            </span>
                          </div>

                          {/* Stats */}
                          <div className='mt-4 flex items-center gap-4 border-t border-katen-border pt-3.5 text-xs text-katen-body'>
                            <span className='inline-flex items-center gap-1.5'>
                              <Heart size={14} className='text-katen-primary' />
                              {article._count?.likes || 0}
                            </span>

                            <span className='inline-flex items-center gap-1.5'>
                              <MessageCircle size={14} />
                              {article._count?.reviews || 0}
                            </span>
                          </div>
                        </div>

                        {/* Article image */}
                        {image && (
                          <Link
                            href={`/articles/${article.slug}`}
                            className='relative h-48 w-full shrink-0 overflow-hidden rounded-xl bg-katen-surface sm:h-[136px] sm:w-[200px]'
                          >
                            <img
                              src={image}
                              alt={article.title}
                              className='h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105'
                            />
                          </Link>
                        )}
                      </div>
                    </article>

                    {index === 2 && adSlot && (
                      <div className='rounded-2xl border border-katen-border bg-white p-4 shadow-katen-card'>
                        <p className='mb-2 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-katen-body'>
                          Sponsored
                        </p>
                        <AdBanner adSlot={adSlot} />
                      </div>
                    )}
                  </div>
                )
              })}
            </section>

            <aside className='hidden lg:block'>
              <div className='sticky top-24 space-y-6'>
                <div className='rounded-2xl border border-katen-border bg-white p-6 shadow-katen-card'>
                  <div className='flex h-10 w-10 items-center justify-center rounded-full bg-katen-surface text-katen-primary'>
                    <Clock3 size={18} />
                  </div>

                  <h3 className='mt-4 text-base font-extrabold text-katen-navy'>
                    Fresh off the press
                  </h3>
                  <WaveAccent />

                  <p className='mt-3 text-xs leading-relaxed text-katen-body'>
                    Chronological updates from educators, students, and authors
                    across the platform.
                  </p>

                  <Link
                    href='/write'
                    className='group mt-5 inline-flex items-center gap-2 rounded-full bg-katen-gradient px-4 py-2 text-xs font-semibold text-white shadow-katen-btn transition-all duration-200 hover:-translate-y-0.5 hover:bg-katen-gradient-hover'
                  >
                    Publish an article
                    <ArrowRight
                      size={13}
                      className='transition-transform duration-200 group-hover:translate-x-0.5'
                    />
                  </Link>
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
            </aside>
          </div>
        )}
      </main>
    </div>
  )
}

function EmptyState() {
  return (
    <div className='mx-auto flex min-h-[420px] max-w-xl flex-col items-center justify-center rounded-2xl border border-katen-border bg-white px-6 py-14 text-center shadow-katen-card'>
      <div className='flex h-16 w-16 items-center justify-center rounded-full bg-katen-gradient text-white shadow-katen-btn'>
        <BookOpen size={26} />
      </div>

      <h2 className='mt-5 text-xl font-extrabold text-katen-navy'>
        No articles yet
      </h2>
      <WaveAccent centered />

      <p className='mt-3 max-w-md text-sm leading-relaxed text-katen-body'>
        New educational articles will appear here as soon as they are published.
      </p>

      <Link
        href='/topics'
        className='group mt-7 inline-flex items-center gap-2 rounded-full bg-katen-gradient px-6 py-3 text-xs font-semibold text-white shadow-katen-btn transition-all duration-200 hover:-translate-y-0.5 hover:bg-katen-gradient-hover'
      >
        Explore topics
        <ArrowRight
          size={14}
          className='transition-transform duration-200 group-hover:translate-x-0.5'
        />
      </Link>
    </div>
  )
}
