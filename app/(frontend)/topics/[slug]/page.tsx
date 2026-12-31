import Link from 'next/link'
import type { Metadata } from 'next'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock3,
  Heart,
  MessageCircle,
  Hash,
  Users,
} from 'lucide-react'

import AdBanner from '@/components/AdBanner'
import FollowTopicButton from '@/components/FollowTopicButton'
import { getTopicBySlug, getTopicFeed, isFollowingTopic } from '@/utils/actions'

export const revalidate = 0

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
        className='h-6 w-6'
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
        className='h-6 w-6'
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
        className='h-6 w-6'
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
        className='h-6 w-6'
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
        className='h-6 w-6'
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

  return <Hash size={24} />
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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }> | { slug: string }
}): Promise<Metadata> {
  const { slug } = await params
  const topic = await getTopicBySlug(slug)

  if (!topic) {
    return {
      title: 'Topic Not Found | Education With Hamza',
    }
  }

  return {
    title: `${topic.name} | Education With Hamza`,
    description: `Explore ${topic.name} articles, educational resources, study tips, and insights on Education With Hamza.`,
  }
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{ slug: string }> | { slug: string }
}) {
  const { slug } = await params
  const topic = await getTopicBySlug(slug)

  if (!topic) {
    return <TopicNotFound />
  }

  const [rawArticles, following] = await Promise.all([
    getTopicFeed(topic.id),
    isFollowingTopic(topic.id),
  ])

  const articles = Array.isArray(rawArticles) ? rawArticles : []
  const followersCount = topic._count?.followers ?? 0
  const adSlot = process.env.NEXT_PUBLIC_ADSENSE_SLOT

  return (
    <div className='min-h-screen bg-white text-katen-navy'>
      {/* Topic Header */}
      <section className='border-b border-katen-border bg-white'>
        <div className='relative mx-auto max-w-[1180px] overflow-hidden px-4 py-10 sm:px-6 lg:px-8 lg:py-12'>
          {/* Decorative SVG orbit */}
          <svg
            viewBox='0 0 180 180'
            aria-hidden='true'
            className='pointer-events-none absolute -right-10 -top-10 h-44 w-44 text-katen-primary/10'
          >
            <circle
              cx='90'
              cy='90'
              r='68'
              fill='none'
              stroke='currentColor'
              strokeWidth='14'
              strokeDasharray='14 10'
            />
          </svg>

          <Link
            href='/topics'
            className='group relative inline-flex items-center gap-2 rounded-full border border-katen-border bg-katen-surface px-3.5 py-1.5 text-xs font-semibold text-katen-body transition-colors hover:border-katen-primary/40 hover:text-katen-primary'
          >
            <ArrowLeft
              size={13}
              className='transition-transform duration-200 group-hover:-translate-x-0.5'
            />
            All topics
          </Link>

          <div className='relative mt-6 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between'>
            <div className='flex items-start gap-4 sm:gap-5'>
              <div className='flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-katen-gradient text-white shadow-katen-btn sm:h-[72px] sm:w-[72px]'>
                <TopicMark slug={topic.slug} />
              </div>

              <div>
                <p className='text-[11px] font-bold uppercase tracking-[0.18em] text-katen-primary'>
                  Topic
                </p>

                <h1 className='mt-1 text-3xl font-extrabold tracking-tight text-katen-navy sm:text-4xl'>
                  {topic.name}
                </h1>
                <WaveAccent />

                <div className='mt-3 flex flex-wrap items-center gap-3 text-xs font-medium text-katen-body sm:text-sm'>
                  <span className='inline-flex items-center gap-1.5'>
                    <Users size={15} className='text-katen-primary' />
                    {followersCount}{' '}
                    {followersCount === 1 ? 'follower' : 'followers'}
                  </span>
                  <span className='h-1 w-1 rounded-full bg-katen-border' />
                  <span>
                    {articles.length}{' '}
                    {articles.length === 1 ? 'article' : 'articles'}
                  </span>
                </div>
              </div>
            </div>

            <div className='shrink-0'>
              <FollowTopicButton
                topicId={topic.id}
                initialFollowing={following}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Feed + Sidebar */}
      <main className='mx-auto max-w-[1180px] px-4 py-10 sm:px-6 lg:px-8'>
        <div className='grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]'>
          <section>
            <div className='mb-6'>
              <h2 className='text-xl font-extrabold text-katen-navy'>
                Latest in {topic.name}
              </h2>
              <WaveAccent />
              <p className='mt-2 text-sm text-katen-body'>
                Fresh articles and ideas from this topic.
              </p>
            </div>

            {articles.length === 0 ? (
              <EmptyTopic topicName={topic.name} />
            ) : (
              <div className='space-y-5'>
                {articles.map((article: any, index: number) => {
                  const authorName =
                    article.user?.name || 'Education With Hamza'
                  const readingTime = getReadingTime(article.content)
                  const image =
                    article.image ||
                    article.coverImage ||
                    article.featuredImage ||
                    null

                  return (
                    <div key={article.id} className='space-y-5'>
                      <article className='group rounded-2xl border border-katen-border bg-white p-5 shadow-katen-card transition-all duration-300 hover:-translate-y-1 hover:border-katen-primary/30 hover:shadow-xl sm:p-6'>
                        <div className='flex flex-col-reverse gap-5 sm:flex-row sm:items-center sm:justify-between'>
                          <div className='min-w-0 flex-1'>
                            {/* Author */}
                            <div className='mb-3 flex flex-wrap items-center gap-2'>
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

                              <Link
                                href={
                                  article.user?.id
                                    ? `/profile/${article.user.id}`
                                    : '/profile'
                                }
                                className='text-xs font-semibold text-katen-navy transition-colors group-hover:text-katen-primary'
                              >
                                {authorName}
                              </Link>

                              <span className='h-1 w-1 rounded-full bg-katen-border' />

                              <span className='text-xs text-katen-body'>
                                {formatDate(article.createdAt)}
                              </span>
                            </div>

                            {/* Title */}
                            <Link href={`/articles/${article.slug}`}>
                              <h3 className='line-clamp-2 text-xl font-extrabold leading-snug tracking-[-0.02em] text-katen-navy transition-colors duration-200 group-hover:text-katen-primary sm:text-2xl'>
                                {article.title}
                              </h3>
                            </Link>

                            {/* Description */}
                            {article.description && (
                              <Link href={`/articles/${article.slug}`}>
                                <p className='mt-2 line-clamp-2 text-sm leading-relaxed text-katen-body'>
                                  {article.description}
                                </p>
                              </Link>
                            )}

                            {/* Metadata */}
                            <div className='mt-4 flex flex-wrap items-center gap-2'>
                              {article.category?.name && (
                                <span className='rounded-full bg-katen-gradient px-3 py-1 text-[11px] font-semibold text-white'>
                                  {article.category.name}
                                </span>
                              )}

                              {article.topics
                                ?.filter(
                                  (item: any) => item.topic?.id !== topic.id,
                                )
                                .slice(0, 2)
                                .map((item: any) => (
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
                                <Heart
                                  size={14}
                                  className='text-katen-primary'
                                />
                                {article._count?.likes || 0}
                              </span>

                              <span className='inline-flex items-center gap-1.5'>
                                <MessageCircle size={14} />
                                {article._count?.reviews || 0}
                              </span>
                            </div>
                          </div>

                          {/* Image */}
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
              </div>
            )}
          </section>

          <aside className='hidden lg:block'>
            <div className='sticky top-24 space-y-6'>
              <div className='rounded-2xl border border-katen-border bg-white p-6 shadow-katen-card'>
                <div className='flex h-10 w-10 items-center justify-center rounded-full bg-katen-surface text-katen-primary'>
                  <TopicMark slug={topic.slug} />
                </div>

                <h3 className='mt-4 text-base font-extrabold text-katen-navy'>
                  About {topic.name}
                </h3>
                <WaveAccent />

                <p className='mt-3 text-xs leading-relaxed text-katen-body'>
                  Follow {topic.name} to keep up with new notes, study guides,
                  and community discussions.
                </p>

                <Link
                  href='/topics'
                  className='group mt-5 inline-flex items-center gap-2 rounded-full border border-katen-border bg-white px-4 py-2 text-xs font-semibold text-katen-navy transition-all duration-200 hover:border-katen-primary/40 hover:bg-katen-surface hover:text-katen-primary'
                >
                  Browse all topics
                  <ArrowRight
                    size={13}
                    className='text-katen-primary transition-transform duration-200 group-hover:translate-x-0.5'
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
      </main>
    </div>
  )
}

function EmptyTopic({ topicName }: { topicName: string }) {
  return (
    <div className='flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-dashed border-katen-border bg-white px-6 py-12 text-center shadow-katen-card'>
      <div className='flex h-16 w-16 items-center justify-center rounded-full bg-katen-gradient text-white shadow-katen-btn'>
        <BookOpen size={26} />
      </div>

      <h3 className='mt-5 text-lg font-extrabold text-katen-navy'>
        No articles yet
      </h3>
      <WaveAccent centered />

      <p className='mt-3 max-w-md text-sm leading-relaxed text-katen-body'>
        There aren&apos;t any published articles about {topicName} yet.
      </p>

      <Link
        href='/latest'
        className='group mt-6 inline-flex items-center gap-2 rounded-full bg-katen-gradient px-6 py-3 text-xs font-semibold text-white shadow-katen-btn transition-all duration-200 hover:-translate-y-0.5 hover:bg-katen-gradient-hover'
      >
        Browse latest articles
        <ArrowRight
          size={14}
          className='transition-transform duration-200 group-hover:translate-x-0.5'
        />
      </Link>
    </div>
  )
}

function TopicNotFound() {
  return (
    <div className='flex min-h-[70vh] flex-col items-center justify-center px-5 text-center'>
      <div className='rounded-2xl border border-katen-border bg-white px-8 py-14 shadow-katen-card'>
        <div className='mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-katen-surface text-katen-primary'>
          <Hash size={28} />
        </div>

        <h1 className='mt-5 text-2xl font-extrabold text-katen-navy'>
          Topic not found
        </h1>
        <WaveAccent centered />

        <p className='mx-auto mt-3 max-w-md text-sm leading-relaxed text-katen-body'>
          The topic you&apos;re looking for doesn&apos;t exist or may have been
          removed.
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
    </div>
  )
}
