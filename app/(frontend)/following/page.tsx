import Link from 'next/link'
import {
  Users,
  ArrowRight,
  Clock,
  Heart,
  Bookmark,
  MessageCircle,
  UserPlus,
} from 'lucide-react'

import AdBanner from '@/components/AdBanner'
import { getFollowingFeed, getCurrentUser } from '@/utils/actions'

export const revalidate = 0

export const metadata = {
  title: 'Following | Education With Hamza',
  description:
    'Read stories from the writers, creators, and topics you follow on Education With Hamza.',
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

export default async function FollowingPage() {
  const [rawArticles, currentUser] = await Promise.all([
    getFollowingFeed(),
    getCurrentUser(),
  ])

  const articles = Array.isArray(rawArticles) ? rawArticles : []
  const adSlot = process.env.NEXT_PUBLIC_ADSENSE_SLOT

  return (
    <div className='min-h-screen bg-white text-katen-navy'>
      {/* Header & Feed Tabs */}
      <section className='border-b border-katen-border bg-white'>
        <div className='mx-auto max-w-[1180px] px-4 pb-0 pt-8 sm:px-6 lg:px-8'>
          <div className='flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between'>
            <div>
              <div className='mb-3 inline-flex items-center gap-2 rounded-full bg-katen-surface px-3.5 py-1.5 text-[11px] font-semibold text-katen-primary'>
                <Users size={13} />
                People you follow
              </div>

              <h1 className='text-3xl font-extrabold tracking-tight text-katen-navy sm:text-4xl'>
                Following
              </h1>
              <WaveAccent />

              <p className='mt-3 max-w-xl text-sm leading-relaxed text-katen-body sm:text-[15px]'>
                Stories from writers and creators you follow. Nothing else gets
                mixed into this feed.
              </p>
            </div>

            <Link
              href='/topics'
              className='group inline-flex w-fit items-center gap-2 rounded-full border border-katen-border bg-white px-5 py-2.5 text-xs font-semibold text-katen-navy transition-all duration-200 hover:border-katen-primary/40 hover:bg-katen-surface hover:text-katen-primary'
            >
              Find writers
              <ArrowRight
                size={14}
                className='transition-transform duration-200 group-hover:translate-x-0.5'
              />
            </Link>
          </div>

          <nav
            aria-label='Feed tabs'
            className='mt-7 flex items-center gap-2 overflow-x-auto pb-4 sm:gap-3'
          >
            <Link
              href='/for-you'
              className='shrink-0 rounded-full border border-katen-border bg-white px-5 py-2 text-xs font-semibold text-katen-body transition-all duration-200 hover:border-katen-primary/30 hover:bg-katen-surface hover:text-katen-navy sm:text-sm'
            >
              For You
            </Link>

            <Link
              href='/following'
              className='shrink-0 rounded-full bg-katen-gradient px-5 py-2 text-xs font-semibold text-white shadow-katen-btn transition-all duration-200 sm:text-sm'
            >
              Following
            </Link>

            <Link
              href='/latest'
              className='shrink-0 rounded-full border border-katen-border bg-white px-5 py-2 text-xs font-semibold text-katen-body transition-all duration-200 hover:border-katen-primary/30 hover:bg-katen-surface hover:text-katen-navy sm:text-sm'
            >
              Latest
            </Link>
          </nav>
        </div>
      </section>

      {/* Main Feed + Sidebar */}
      <main className='mx-auto max-w-[1180px] px-4 py-10 sm:px-6 lg:px-8'>
        {!currentUser ? (
          <LoginState />
        ) : articles.length === 0 ? (
          <EmptyFollowingState />
        ) : (
          <div className='grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]'>
            <section>
              <div className='mb-6'>
                <h2 className='text-lg font-extrabold text-katen-navy'>
                  Latest from people you follow
                </h2>
                <WaveAccent />
                <p className='mt-2 text-xs text-katen-body'>
                  New stories from your network
                </p>
              </div>

              <div className='space-y-5'>
                {articles.map((article: any, index: number) => (
                  <div key={article.id} className='space-y-5'>
                    <FollowingArticleCard article={article} />

                    {index === 2 && adSlot && (
                      <div className='rounded-2xl border border-katen-border bg-white p-4 shadow-katen-card'>
                        <p className='mb-2 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-katen-body'>
                          Sponsored
                        </p>
                        <AdBanner adSlot={adSlot} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <aside className='hidden lg:block'>
              <div className='sticky top-24 space-y-6'>
                <div className='rounded-2xl border border-katen-border bg-white p-6 shadow-katen-card'>
                  <div className='flex h-10 w-10 items-center justify-center rounded-full bg-katen-surface text-katen-primary'>
                    <Users size={18} />
                  </div>

                  <h3 className='mt-4 text-base font-extrabold text-katen-navy'>
                    Your following feed
                  </h3>
                  <WaveAccent />

                  <p className='mt-3 text-xs leading-relaxed text-katen-body'>
                    This feed only contains stories published by people
                    you&apos;ve chosen to follow.
                  </p>

                  <Link
                    href='/topics'
                    className='group mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-katen-primary transition-colors hover:underline'
                  >
                    Discover more writers
                    <ArrowRight
                      size={13}
                      className='transition-transform duration-200 group-hover:translate-x-0.5'
                    />
                  </Link>
                </div>

                <div className='overflow-hidden rounded-2xl bg-katen-gradient p-6 text-white shadow-katen-card transition-all duration-300 hover:shadow-xl'>
                  <div className='flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm'>
                    <UserPlus size={18} />
                  </div>

                  <h3 className='mt-4 text-base font-extrabold'>
                    Know something worth sharing?
                  </h3>

                  <p className='mt-2 text-xs leading-relaxed text-white/90'>
                    Share your knowledge with other students and learners.
                  </p>

                  <Link
                    href='/write'
                    className='group mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-katen-navy transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm'
                  >
                    Write an article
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
        )}
      </main>
    </div>
  )
}

function FollowingArticleCard({ article }: { article: any }) {
  const author = article.user
  const authorName = author?.name || 'Education With Hamza'

  const initials = authorName
    .split(' ')
    .map((word: string) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const date = article.createdAt
    ? new Date(article.createdAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : ''

  return (
    <article className='group rounded-2xl border border-katen-border bg-white p-5 shadow-katen-card transition-all duration-300 hover:-translate-y-1 hover:border-katen-primary/30 hover:shadow-xl sm:p-6'>
      <div className='flex flex-col-reverse gap-5 sm:flex-row sm:items-center sm:justify-between'>
        <div className='min-w-0 flex-1'>
          <div className='mb-3 flex flex-wrap items-center gap-2.5'>
            <Link
              href={author?.id ? `/profile/${author.id}` : '#'}
              className='inline-flex items-center gap-2'
            >
              {author?.image ? (
                <img
                  src={author.image}
                  alt={authorName}
                  className='h-7 w-7 rounded-full object-cover ring-1 ring-katen-border'
                />
              ) : (
                <div className='flex h-7 w-7 items-center justify-center rounded-full bg-katen-gradient text-[9px] font-bold text-white'>
                  {initials}
                </div>
              )}

              <div className='flex items-center gap-1.5'>
                <span className='text-xs font-semibold text-katen-navy transition-colors group-hover:text-katen-primary'>
                  {authorName}
                </span>

                <span className='h-1 w-1 rounded-full bg-katen-border' />

                <span className='text-[11px] text-katen-body'>Following</span>
              </div>
            </Link>

            {article.category?.title && (
              <span className='rounded-full bg-katen-gradient px-3 py-0.5 text-[11px] font-semibold text-white'>
                {article.category.title}
              </span>
            )}
          </div>

          <Link href={`/articles/${article.slug}`}>
            <h2 className='line-clamp-2 text-lg font-extrabold leading-snug text-katen-navy transition-colors duration-200 group-hover:text-katen-primary sm:text-xl'>
              {article.title}
            </h2>
          </Link>

          {article.short_desc && (
            <p className='mt-2 line-clamp-2 text-sm leading-relaxed text-katen-body'>
              {article.short_desc}
            </p>
          )}

          <div className='mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-katen-body'>
            {date && <span>{date}</span>}

            {article.readTime && (
              <>
                <span className='h-1 w-1 rounded-full bg-katen-border' />
                <span className='inline-flex items-center gap-1'>
                  <Clock size={12} />
                  {article.readTime}
                </span>
              </>
            )}
          </div>

          <div className='mt-4 flex items-center gap-4 border-t border-katen-border pt-3.5 text-katen-body'>
            <button
              type='button'
              className='inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-all duration-200 hover:bg-katen-surface hover:text-katen-primary active:scale-95'
            >
              <Heart size={15} />
              <span>{article._count?.likes || 0}</span>
            </button>

            <button
              type='button'
              className='inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-all duration-200 hover:bg-katen-surface hover:text-katen-navy active:scale-95'
            >
              <MessageCircle size={15} />
              <span>{article._count?.reviews || 0}</span>
            </button>

            <button
              type='button'
              aria-label='Save article'
              className='ml-auto inline-flex h-8 w-8 items-center justify-center rounded-full transition-all duration-200 hover:bg-katen-surface hover:text-katen-primary active:scale-95'
            >
              <Bookmark size={16} />
            </button>
          </div>
        </div>

        {article.image && (
          <Link
            href={`/articles/${article.slug}`}
            className='relative h-48 w-full shrink-0 overflow-hidden rounded-xl bg-katen-surface sm:h-[144px] sm:w-[200px]'
          >
            <img
              src={article.image}
              alt={article.title}
              className='h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105'
            />
          </Link>
        )}
      </div>
    </article>
  )
}

function EmptyFollowingState() {
  return (
    <div className='mx-auto max-w-xl rounded-2xl border border-katen-border bg-white px-6 py-16 text-center shadow-katen-card sm:py-20'>
      <div className='mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-katen-gradient text-white shadow-katen-btn'>
        <Users size={26} />
      </div>

      <h2 className='mt-5 text-xl font-extrabold text-katen-navy'>
        Your following feed is empty
      </h2>
      <WaveAccent centered />

      <p className='mx-auto mt-3 max-w-md text-sm leading-relaxed text-katen-body'>
        Follow writers whose knowledge you enjoy and their newest stories will
        appear here.
      </p>

      <div className='mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row'>
        <Link
          href='/topics'
          className='group inline-flex items-center gap-2 rounded-full bg-katen-gradient px-6 py-3 text-xs font-semibold text-white shadow-katen-btn transition-all duration-200 hover:-translate-y-0.5 hover:bg-katen-gradient-hover'
        >
          Discover writers
          <ArrowRight
            size={14}
            className='transition-transform duration-200 group-hover:translate-x-0.5'
          />
        </Link>

        <Link
          href='/for-you'
          className='inline-flex items-center gap-2 rounded-full border border-katen-border bg-white px-6 py-3 text-xs font-semibold text-katen-navy transition-all duration-200 hover:border-katen-primary/40 hover:bg-katen-surface hover:text-katen-primary'
        >
          Explore For You
        </Link>
      </div>
    </div>
  )
}

function LoginState() {
  return (
    <div className='mx-auto max-w-xl rounded-2xl border border-katen-border bg-white px-6 py-16 text-center shadow-katen-card sm:py-20'>
      <div className='mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-katen-gradient text-white shadow-katen-btn'>
        <Users size={26} />
      </div>

      <h2 className='mt-5 text-xl font-extrabold text-katen-navy'>
        Build your following feed
      </h2>
      <WaveAccent centered />

      <p className='mx-auto mt-3 max-w-md text-sm leading-relaxed text-katen-body'>
        Sign in to follow writers, discover their stories, and create your own
        personalized learning network.
      </p>

      <Link
        href='/login'
        className='group mt-7 inline-flex items-center gap-2 rounded-full bg-katen-gradient px-6 py-3 text-xs font-semibold text-white shadow-katen-btn transition-all duration-200 hover:-translate-y-0.5 hover:bg-katen-gradient-hover'
      >
        Sign in
        <ArrowRight
          size={14}
          className='transition-transform duration-200 group-hover:translate-x-0.5'
        />
      </Link>
    </div>
  )
}
