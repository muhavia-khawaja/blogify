import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronRight,
  Clock3,
  Sparkles,
} from 'lucide-react'

import AdBanner from '@/components/AdBanner'
import AnalyticsTracker from '@/components/AnalyticsTracker'
import BlogInteraction from '@/components/BlogInteraction'
import FollowButtonClient from '@/components/FollowButtonClient'
import JsonLd from '@/components/JsonLd'
import ReadingMode from '@/components/ReadingMode'
import ReadingProgress from '@/components/ReadingProgress'
import ReadAloud from '@/components/ReadAloud'
import ReviewsSection from '@/components/ReviewsSection'
import TranslatableArticleContent from '@/components/TranslatableArticleContent'
import TranslateArticle from '@/components/TranslateArticle'
import {
  getArticleBySlug,
  getCurrentUser,
  getRelatedPosts,
  isFollowingUser,
} from '@/utils/actions'
import { createReviewAction } from '@/utils/reviewsAction'
import { buildMetadata, getAbsoluteUrl, SITE_NAME } from '@/utils/seo'

export const revalidate = 0

const FALLBACK_IMAGE = '/banner.jpg'

const LOGO_URL =
  'https://www.ewhamza.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Flogo2.0d308b88.webp&w=1920&q=75'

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
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function formatFullDate(date?: Date | string | null) {
  if (!date) return 'Recent'
  const parsed = new Date(date)
  if (Number.isNaN(parsed.getTime())) return 'Recent'
  return parsed.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

function toIsoString(date?: Date | string | null) {
  if (!date) return undefined
  const parsed = date instanceof Date ? date : new Date(date)
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString()
}

function getInitial(name?: string | null) {
  return name?.trim()?.charAt(0)?.toUpperCase() || 'E'
}

function extractContextKeywords(article: any): string[] {
  const topicNames = Array.isArray(article.topics)
    ? article.topics
        .map((t: any) => t?.topic?.name)
        .filter(
          (n: unknown): n is string => typeof n === 'string' && n.length > 0,
        )
    : []

  if (topicNames.length > 0) return topicNames.slice(0, 3)

  const rawText = `${article.title || ''} ${article.short_desc || ''}`
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 5)

  const unique = Array.from(new Set(rawText))
  return unique.length > 0 ? unique.slice(0, 3) : ['Study Guides']
}

function ContextualInlineAd({
  slot,
  position,
  keywords,
  categoryTitle,
}: {
  slot: string
  position: 3 | 4
  keywords: string[]
  categoryTitle: string
}) {
  const primaryKeyword = keywords[0] || categoryTitle
  const secondaryKeyword = keywords[1] || 'Exam Prep'

  const label =
    position === 3
      ? `Related to ${primaryKeyword}`
      : `More on ${secondaryKeyword}`

  const note =
    position === 3
      ? `Recommended resources matching "${primaryKeyword}" in this guide.`
      : `Helpful tools and study notes for ${categoryTitle} & ${secondaryKeyword}.`

  return (
    <div
      data-ad-placement={`post-${position}`}
      className='my-9 rounded-2xl border border-katen-border bg-katen-surface/60 px-5 py-4'
    >
      <div className='mb-2.5 flex flex-wrap items-center justify-between gap-2'>
        <span className='inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-0.5 text-[11px] font-semibold text-katen-primary ring-1 ring-katen-border'>
          <Sparkles className='h-3 w-3' />
          {label}
        </span>
        <span className='text-[10px] font-medium uppercase tracking-[0.16em] text-katen-body'>
          Ad · Post {position}
        </span>
      </div>
      <p className='mb-3 text-xs text-katen-body'>{note}</p>
      <AdBanner adSlot={slot} className='rounded-xl bg-white p-2' />
    </div>
  )
}

function ArticleImage({
  src,
  alt,
  className = '',
  priority = false,
}: {
  src?: string | null
  alt: string
  className?: string
  priority?: boolean
}) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes='(max-width: 1024px) 100vw, 1180px'
        className={className}
      />
    )
  }

  return (
    <div className='absolute inset-0 flex items-center justify-center overflow-hidden bg-katen-gradient'>
      <div className='relative flex h-full w-full items-center justify-center'>
        <Image
          src={LOGO_URL}
          alt='Education With Hamza'
          width={220}
          height={80}
          className='object-contain brightness-110'
          unoptimized
        />
      </div>
    </div>
  )
}

function AuthorAvatar({
  image,
  name,
  size = 'md',
}: {
  image?: string | null
  name?: string | null
  size?: 'sm' | 'md' | 'lg'
}) {
  const sizes = {
    sm: 'h-9 w-9',
    md: 'h-11 w-11',
    lg: 'h-16 w-16',
  }

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-lg',
  }

  if (image) {
    return (
      <div
        className={`relative shrink-0 overflow-hidden rounded-full bg-katen-surface ring-1 ring-katen-border ${sizes[size]}`}
      >
        <Image
          src={image}
          alt={name || 'Author'}
          fill
          sizes='64px'
          className='object-cover object-top'
        />
      </div>
    )
  }

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full bg-katen-gradient font-bold text-white ${sizes[size]} ${textSizes[size]}`}
    >
      {getInitial(name)}
    </div>
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticleBySlug(slug)

  if (!article) {
    return buildMetadata({
      title: 'Article not found',
      description: 'The requested article could not be found.',
      path: `/articles/${slug}`,
      type: 'website',
      noIndex: true,
    })
  }

  const description =
    article.short_desc ||
    article.long_desc ||
    `Read ${article.title} on Education With Hamza.`

  const image = article.image || FALLBACK_IMAGE

  return buildMetadata({
    title: article.title,
    description,
    path: `/articles/${article.slug}`,
    image,
    type: 'article',
    publishedTime: article.createdAt,
    modifiedTime: article.updatedAt,
    authors: article.user?.name ? [article.user.name] : [],
  })
}

export default async function ArticleDetail({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const [article, currentUser] = await Promise.all([
    getArticleBySlug(slug),
    getCurrentUser(),
  ])

  if (!article) {
    notFound()
  }

  const [rawRelatedPosts, isFollowingInitial] = await Promise.all([
    getRelatedPosts(article.category?.id, article.id),
    article.user?.id && currentUser?.id
      ? isFollowingUser(article.user.id)
      : false,
  ])

  const relatedPosts = Array.isArray(rawRelatedPosts) ? rawRelatedPosts : []
  const adSlot = process.env.NEXT_PUBLIC_ADSENSE_SLOT
  const adSlotPost3 = process.env.NEXT_PUBLIC_ADSENSE_SLOT_POST_3 || adSlot
  const adSlotPost4 = process.env.NEXT_PUBLIC_ADSENSE_SLOT_POST_4 || adSlot
  const reviews = Array.isArray(article.reviews) ? article.reviews : []
  const keywords = extractContextKeywords(article)
  const categoryTitle = article.category?.title || 'Journal'

  const reviewData = reviews.map((review: any) => ({
    id: review.id,
    content: review.content,
    name: review.name,
    email: review.email,
    rating:
      review.rating === null || review.rating === undefined
        ? null
        : review.rating,
    createdAt: toIsoString(review.createdAt) ?? new Date().toISOString(),
    articleId: review.articleId ?? article.id,
    parentId: review.parentId ?? null,
  }))

  const ratedReviews = reviews.filter(
    (review: any) =>
      review.rating !== null &&
      review.rating !== undefined &&
      Number(review.rating) > 0,
  )

  const averageRating =
    ratedReviews.length > 0
      ? ratedReviews.reduce(
          (total: number, review: any) => total + Number(review.rating),
          0,
        ) / ratedReviews.length
      : 0

  const authorId = article.user?.id
  const publishedIso = toIsoString(article.createdAt)
  const modifiedIso = toIsoString(article.updatedAt) || publishedIso

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: getAbsoluteUrl('/'),
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Articles',
            item: getAbsoluteUrl('/latest'),
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: article.title,
            item: getAbsoluteUrl(`/articles/${article.slug}`),
          },
        ],
      },
      {
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.short_desc || article.long_desc || article.title,
        image: article.image
          ? getAbsoluteUrl(article.image)
          : getAbsoluteUrl(FALLBACK_IMAGE),
        ...(publishedIso ? { datePublished: publishedIso } : {}),
        ...(modifiedIso ? { dateModified: modifiedIso } : {}),
        author: {
          '@type': 'Person',
          name: article.user?.name || 'Education With Hamza Writer',
          ...(authorId
            ? {
                url: getAbsoluteUrl(`/profile/${authorId}`),
              }
            : {}),
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: getAbsoluteUrl('/'),
          logo: {
            '@type': 'ImageObject',
            url: getAbsoluteUrl('/images/logo.png'),
          },
        },
        mainEntityOfPage: getAbsoluteUrl(`/articles/${article.slug}`),
        url: getAbsoluteUrl(`/articles/${article.slug}`),
      },
    ],
  }

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <ReadingProgress />
      <AnalyticsTracker articleId={article.id} userId={currentUser?.id} />

      <article className='min-h-screen overflow-x-clip bg-white text-katen-navy'>
        <section className='mx-auto max-w-[1180px] px-4 pt-5 sm:px-6 sm:pt-6 lg:px-8'>
          {/* Single-row toolbar: icon-only on mobile, full pills on sm+ */}
          <div className='mb-4 flex w-full max-w-full flex-nowrap items-center justify-between gap-2'>
            <Link
              href='/latest'
              aria-label='Back to articles'
              className='group inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-katen-border bg-white text-xs font-semibold text-katen-body transition-colors hover:border-katen-primary/40 hover:text-katen-primary sm:w-auto sm:gap-2 sm:px-3.5'
            >
              <ArrowLeft className='h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5' />
              <span className='hidden sm:inline'>Back to articles</span>
            </Link>

            <div className='flex min-w-0 flex-nowrap items-center gap-1.5 sm:gap-2 [&>*]:mt-0 [&>*]:w-auto [&>*]:shrink-0 [&_button]:h-9 [&_button]:min-w-9 [&_button]:rounded-full [&_button]:px-2 [&_button]:text-xs sm:[&_button]:px-3.5 [&_button_svg+span]:hidden sm:[&_button_svg+span]:inline [&_button_svg:last-child]:hidden sm:[&_button_svg:last-child]:inline'>
              {ratedReviews.length > 0 && (
                <a
                  href='#reviews'
                  aria-label={`Reviews ${averageRating.toFixed(1)} out of 5`}
                  className='inline-flex h-9 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-katen-border bg-white px-2.5 text-xs font-semibold text-katen-navy transition-colors hover:border-katen-primary/40 hover:text-katen-primary sm:gap-1.5 sm:px-3.5'
                >
                  <span className='text-katen-primary'>★</span>
                  <span>{averageRating.toFixed(1)}</span>
                  <span className='hidden text-katen-body sm:inline'>
                    ({ratedReviews.length})
                  </span>
                </a>
              )}

              {article.long_desc && (
                <TranslateArticle
                  title={article.title}
                  content={article.long_desc}
                />
              )}

              {article.long_desc && (
                <ReadingMode
                  longDesc={article.long_desc}
                  title={article.title}
                />
              )}
            </div>
          </div>

          <header className='group relative h-[340px] w-full overflow-hidden rounded-2xl border border-katen-border bg-[#121c2d] sm:h-[470px]'>
            <ArticleImage
              src={article.image}
              alt={article.title}
              priority
              className='object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]'
            />
            <div className='absolute inset-0 bg-gradient-to-t from-[#121c2d]/95 via-[#121c2d]/55 to-transparent' />

            <div className='relative z-10 flex h-full flex-col items-center justify-end px-5 pb-7 text-center sm:px-10 sm:pb-11'>
              <div className='mb-3 flex flex-wrap items-center justify-center gap-2'>
                <span className='rounded-full bg-katen-gradient px-3.5 py-1 text-[11px] font-semibold text-white'>
                  {categoryTitle}
                </span>
                {article.featured && (
                  <span className='rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm'>
                    Featured
                  </span>
                )}
              </div>

              <h1 className='max-w-3xl text-2xl font-extrabold leading-tight text-white sm:text-4xl lg:text-[42px]'>
                {article.title}
              </h1>

              <div className='mt-3.5 flex flex-wrap items-center justify-center gap-2.5 text-xs font-medium text-white/85 sm:text-sm'>
                <span>{article.user?.name || 'Education With Hamza'}</span>
                <span>•</span>
                <span>{formatDate(article.createdAt)}</span>
                {article.readTime ? (
                  <>
                    <span>•</span>
                    <span>{article.readTime} min read</span>
                  </>
                ) : null}
              </div>
            </div>
          </header>
        </section>

        {/* Main Column + Katen Sidebar */}
        <div className='mx-auto max-w-[1180px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12'>
          <div className='grid grid-cols-1 gap-8 lg:grid-cols-12'>
            <main className='min-w-0 lg:col-span-8'>
              {/* Meta bar */}
              <div className='mb-7 flex flex-col gap-4 border-b border-katen-border pb-5 sm:flex-row sm:items-center sm:justify-between'>
                <div className='flex items-center gap-3'>
                  {authorId ? (
                    <Link href={`/profile/${authorId}`}>
                      <AuthorAvatar
                        image={article.user?.image}
                        name={article.user?.name}
                        size='md'
                      />
                    </Link>
                  ) : (
                    <AuthorAvatar
                      image={article.user?.image}
                      name={article.user?.name}
                      size='md'
                    />
                  )}
                  <div>
                    {authorId ? (
                      <Link
                        href={`/profile/${authorId}`}
                        className='text-sm font-bold text-katen-navy hover:text-katen-primary'
                      >
                        {article.user?.name || 'Education With Hamza'}
                      </Link>
                    ) : (
                      <p className='text-sm font-bold text-katen-navy'>
                        {article.user?.name || 'Education With Hamza'}
                      </p>
                    )}
                    <div className='mt-0.5 flex flex-wrap items-center gap-3 text-xs text-katen-body'>
                      <span className='inline-flex items-center gap-1'>
                        <CalendarDays className='h-3.5 w-3.5 text-katen-primary' />
                        {formatFullDate(article.createdAt)}
                      </span>
                      {article.readTime ? (
                        <span className='inline-flex items-center gap-1'>
                          <Clock3 className='h-3.5 w-3.5 text-katen-primary' />
                          {article.readTime} min read
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>

                {authorId && currentUser?.id && currentUser.id !== authorId && (
                  <FollowButtonClient
                    authorId={authorId}
                    initialFollowing={isFollowingInitial}
                  />
                )}
              </div>

              {article.short_desc && (
                <p className='mb-7 text-base font-medium leading-relaxed text-katen-body sm:text-lg'>
                  {article.short_desc}
                </p>
              )}

              {/* Clean editorial prose */}
              <div className='text-katen-navy'>
                <TranslatableArticleContent
                  title={article.title}
                  content={article.long_desc}
                />
              </div>

              {/* Relevant Post 3 & Post 4 Ads */}
              {adSlotPost3 && (
                <ContextualInlineAd
                  slot={adSlotPost3}
                  position={3}
                  keywords={keywords}
                  categoryTitle={categoryTitle}
                />
              )}

              {adSlotPost4 && (
                <ContextualInlineAd
                  slot={adSlotPost4}
                  position={4}
                  keywords={keywords}
                  categoryTitle={categoryTitle}
                />
              )}

              {/* Topic Tags */}
              {article.topics?.length > 0 && (
                <div className='mt-8 flex flex-wrap gap-2 border-t border-katen-border pt-6'>
                  {article.topics.map(({ topic }: any) => (
                    <Link
                      key={topic.id}
                      href={`/topics/${topic.slug}`}
                      className='rounded-full border border-katen-border bg-white px-3.5 py-1.5 text-xs font-medium text-katen-body transition-colors hover:border-katen-primary/40 hover:text-katen-primary'
                    >
                      #{topic.name}
                    </Link>
                  ))}
                </div>
              )}

              {/* Share & Reactions */}
              <div className='mt-8 border-t border-katen-border pt-6'>
                <BlogInteraction
                  articleId={article.id}
                  articleSlug={article.slug}
                />
              </div>

              {/* Author Box */}
              {article.user && (
                <section className='mt-10 rounded-xl border border-katen-border bg-white p-6 sm:p-7'>
                  <div className='flex flex-col gap-5 sm:flex-row sm:items-center'>
                    {authorId ? (
                      <Link href={`/profile/${authorId}`}>
                        <AuthorAvatar
                          image={article.user.image}
                          name={article.user.name}
                          size='lg'
                        />
                      </Link>
                    ) : (
                      <AuthorAvatar
                        image={article.user.image}
                        name={article.user.name}
                        size='lg'
                      />
                    )}
                    <div className='flex-1'>
                      <p className='text-[11px] font-bold uppercase tracking-wider text-katen-primary'>
                        Author
                      </p>
                      <h2 className='mt-0.5 text-lg font-extrabold text-katen-navy'>
                        {article.user.name}
                      </h2>
                      <p className='mt-1.5 text-sm leading-relaxed text-katen-body'>
                        Explore more articles from this writer and follow them
                        for future guides.
                      </p>
                    </div>
                    {authorId &&
                      currentUser?.id &&
                      currentUser.id !== authorId && (
                        <FollowButtonClient
                          authorId={authorId}
                          initialFollowing={isFollowingInitial}
                        />
                      )}
                  </div>
                </section>
              )}

              <div className='mt-10'>
                <ReviewsSection
                  reviews={reviewData}
                  articleId={article.id}
                  createReview={createReviewAction}
                />
              </div>
            </main>

            <aside className='lg:col-span-4'>
              <div className='space-y-7 lg:sticky lg:top-24'>
                <div className='rounded-xl border border-katen-border bg-white p-6 text-center'>
                  <p className='text-2xl font-extrabold text-katen-navy'>
                    ewhamza<span className='text-katen-primary'>.</span>
                  </p>
                  <div className='flex justify-center'>
                    <WaveAccent centered />
                  </div>
                  <p className='mt-3 text-sm leading-relaxed text-katen-body'>
                    Listen to this article with the audio reader.
                  </p>
                  <div className='mt-4 text-left'>
                    <ReadAloud text={article.long_desc} />
                  </div>
                </div>

                {relatedPosts.length > 0 && (
                  <div className='rounded-xl border border-katen-border bg-white p-6'>
                    <div className='mb-4 flex items-center justify-between'>
                      <div>
                        <h2 className='text-base font-extrabold text-katen-navy'>
                          Popular Posts
                        </h2>
                        <WaveAccent />
                      </div>
                      <BookOpen className='h-4 w-4 text-katen-primary' />
                    </div>

                    <div className='divide-y divide-katen-border'>
                      {relatedPosts
                        .slice(0, 4)
                        .map((post: any, idx: number) => (
                          <Link
                            key={post.id}
                            href={`/articles/${post.slug}`}
                            className='group flex items-center gap-3.5 py-4 first:pt-1 last:pb-0'
                          >
                            <span className='flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-katen-primary/40 text-[11px] font-bold text-katen-primary'>
                              {idx + 1}
                            </span>
                            <div className='relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-katen-surface'>
                              <ArticleImage
                                src={post.image}
                                alt={post.title}
                                className='object-cover object-top transition-transform duration-300 group-hover:scale-110'
                              />
                            </div>
                            <div className='min-w-0'>
                              <h3 className='line-clamp-2 text-sm font-bold leading-snug text-katen-navy transition-colors group-hover:text-katen-primary'>
                                {post.title}
                              </h3>
                              <p className='mt-1 text-xs text-katen-body'>
                                {formatDate(post.createdAt)}
                              </p>
                            </div>
                          </Link>
                        ))}
                    </div>
                  </div>
                )}

                {adSlot && (
                  <div className='rounded-xl border border-katen-border bg-white p-4'>
                    <p className='mb-2 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-katen-body'>
                      Related to {keywords[0] || categoryTitle}
                    </p>
                    <AdBanner adSlot={adSlot} />
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>

        {/* Bottom Katen Strip */}
        {relatedPosts.length > 0 && (
          <section className='border-t border-katen-border bg-white'>
            <div className='mx-auto max-w-[1180px] px-4 py-14 sm:px-6 lg:px-8'>
              <div className='flex flex-col justify-between gap-4 sm:flex-row sm:items-end'>
                <div>
                  <h2 className='text-2xl font-extrabold text-katen-navy'>
                    You might also like
                  </h2>
                  <WaveAccent />
                </div>
                <Link
                  href='/latest'
                  className='inline-flex items-center gap-1.5 text-xs font-semibold text-katen-body hover:text-katen-primary'
                >
                  View all articles
                  <ArrowRight className='h-3.5 w-3.5' />
                </Link>
              </div>

              <div className='mt-7 grid gap-6 md:grid-cols-3'>
                {relatedPosts.slice(0, 3).map((post: any) => (
                  <Link
                    key={post.id}
                    href={`/articles/${post.slug}`}
                    className='group overflow-hidden rounded-xl border border-katen-border bg-white transition-colors hover:border-katen-primary/40'
                  >
                    <div className='relative aspect-video overflow-hidden bg-katen-surface'>
                      <ArticleImage
                        src={post.image}
                        alt={post.title}
                        className='object-cover object-top transition-transform duration-500 group-hover:scale-105'
                      />
                      <span className='absolute left-3 top-3 rounded-full bg-katen-gradient px-3 py-1 text-[10px] font-semibold text-white'>
                        {post.category?.title || 'Article'}
                      </span>
                    </div>
                    <div className='p-5'>
                      <h3 className='line-clamp-2 text-base font-bold text-katen-navy group-hover:text-katen-primary'>
                        {post.title}
                      </h3>
                      {post.short_desc && (
                        <p className='mt-2 line-clamp-2 text-sm text-katen-body'>
                          {post.short_desc}
                        </p>
                      )}
                      <div className='mt-4 flex items-center justify-between border-t border-katen-border pt-3.5'>
                        <div className='flex items-center gap-2'>
                          <AuthorAvatar
                            image={post.user?.image}
                            name={post.user?.name}
                            size='sm'
                          />
                          <span className='max-w-[140px] truncate text-xs font-semibold text-katen-navy'>
                            {post.user?.name || 'Writer'}
                          </span>
                        </div>
                        <ChevronRight className='h-4 w-4 text-katen-body transition-transform group-hover:translate-x-1 group-hover:text-katen-primary' />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </article>
    </>
  )
}
