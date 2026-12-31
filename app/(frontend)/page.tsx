import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  GraduationCap,
  Heart,
  MessageCircle,
  PenLine,
  Sparkles,
} from 'lucide-react'

import AdBanner from '@/components/AdBanner'
import ArticleTabs from '@/components/ArticleTabs'
import {
  getLandingPageArticles,
  getLandingPageTopics,
  saveSubscriptionAction,
} from '@/utils/actions'
import NewsletterCard from '@/components/NewsletterCard'

export const revalidate = 0

type LandingArticle = {
  id: string
  title: string
  slug: string
  excerpt?: string | null
  image?: string | null
  date?: string | null
  createdAt?: string | Date | null
  views?: number | null
  likes?: number | null
  commentsCount?: number | null
  category?: { name?: string | null; slug?: string | null } | string | null
  author?: { name?: string | null; image?: string | null } | null
}

type LandingTopic = {
  id?: string
  name: string
  slug: string
  count?: number | null
}

function formatArticleDate(article: LandingArticle): string {
  if (article.date) return article.date
  if (!article.createdAt) return 'Recent'
  const parsed = new Date(article.createdAt)
  if (Number.isNaN(parsed.getTime())) return 'Recent'
  return parsed.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

function getCategoryLabel(article: LandingArticle): string {
  if (!article.category) return 'Journal'
  if (typeof article.category === 'string') return article.category
  return article.category.name || 'Journal'
}

function WaveAccent() {
  return (
    <svg
      width='44'
      height='8'
      viewBox='0 0 44 8'
      fill='none'
      aria-hidden='true'
      className='mt-1.5 text-katen-primary'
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

export default async function LandingPage() {
  const [rawArticles, rawTopics] = await Promise.all([
    getLandingPageArticles(),
    getLandingPageTopics(),
  ])

  const articles = (
    Array.isArray(rawArticles) ? rawArticles : []
  ) as LandingArticle[]
  const topics = (Array.isArray(rawTopics) ? rawTopics : []) as LandingTopic[]

  const featuredArticle = articles[0] ?? null

  const popularTabs = [...articles]
    .sort((a, b) => (b.views ?? b.likes ?? 0) - (a.views ?? a.likes ?? 0))
    .slice(0, 4)
    .map((article) => ({
      id: article.id,
      title: article.title,
      slug: article.slug,
      image: article.image ?? null,
      date: formatArticleDate(article),
    }))

  const recentTabs = articles.slice(0, 4).map((article) => ({
    id: article.id,
    title: article.title,
    slug: article.slug,
    image: article.image ?? null,
    date: formatArticleDate(article),
  }))

  const editorPickMain = articles[1] ?? featuredArticle
  const editorPickSide = articles.slice(1, 5)
  const trendingArticles = articles.slice(0, 4)
  const latestArticles = articles.slice(0, 6)

  const adSlot = process.env.NEXT_PUBLIC_ADSENSE_SLOT

  return (
    <div className='mx-auto max-w-[1180px] space-y-14 px-4 py-8 sm:px-6 lg:px-8'>
      {/* Top Grid: Hero + Popular/Recent Tabs */}
      <section className='grid grid-cols-1 gap-8 lg:grid-cols-12'>
        <div className='lg:col-span-8'>
          {featuredArticle ? (
            <article className='group relative h-[390px] overflow-hidden rounded-2xl border border-katen-border bg-[#121c2d] shadow-katen-card transition-all duration-300 hover:shadow-xl sm:h-[465px]'>
              {featuredArticle.image ? (
                <Image
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  fill
                  priority
                  sizes='(max-width: 1024px) 100vw, 66vw'
                  className='object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]'
                />
              ) : (
                <div className='flex h-full w-full items-center justify-center bg-katen-surface'>
                  <BookOpen className='h-14 w-14 text-katen-primary' />
                </div>
              )}

              {/* Scrim keeps overlayed titles readable even over busy graphics */}
              <div className='absolute inset-0 bg-gradient-to-t from-[#121c2d]/95 via-[#121c2d]/55 to-[#121c2d]/10 transition-opacity duration-300 group-hover:opacity-95' />

              <div className='relative z-10 flex h-full flex-col justify-end p-6 sm:p-8'>
                <div className='mb-3 flex items-center gap-2'>
                  <span className='rounded-full bg-katen-gradient px-3.5 py-1 text-[11px] font-semibold tracking-wide text-white shadow-katen-btn'>
                    {getCategoryLabel(featuredArticle)}
                  </span>
                  <span className='inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/90 backdrop-blur-sm'>
                    <Sparkles size={11} />
                    Featured
                  </span>
                </div>

                <Link href={`/articles/${featuredArticle.slug}`}>
                  <h1 className='max-w-2xl text-2xl font-extrabold leading-[1.2] text-white transition-colors duration-200 group-hover:text-katen-secondary sm:text-[34px]'>
                    {featuredArticle.title}
                  </h1>
                </Link>

                <div className='mt-3.5 flex flex-wrap items-center gap-2.5 text-xs font-medium text-white/85'>
                  <span>
                    {featuredArticle.author?.name || 'Education With Hamza'}
                  </span>
                  <span className='h-1 w-1 rounded-full bg-white/60' />
                  <span>{formatArticleDate(featuredArticle)}</span>
                </div>
              </div>
            </article>
          ) : (
            <div className='flex h-[390px] flex-col items-center justify-center rounded-2xl border border-katen-border bg-katen-surface p-8 text-center shadow-katen-card'>
              <GraduationCap className='h-10 w-10 text-katen-primary' />
              <h1 className='mt-3 text-xl font-bold text-katen-navy'>
                No published articles yet
              </h1>
              <p className='mt-1 text-sm text-katen-body'>
                Publish a post from the control panel to populate the homepage.
              </p>
              <Link
                href='/write'
                className='mt-5 inline-flex items-center gap-2 rounded-full bg-katen-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-katen-btn transition-all duration-200 hover:bg-katen-gradient-hover hover:-translate-y-0.5'
              >
                <PenLine size={16} />
                Write first article
              </Link>
            </div>
          )}
        </div>

        <div className='lg:col-span-4'>
          <ArticleTabs popular={popularTabs} recent={recentTabs} />
        </div>
      </section>

      {/* Main Feed + Right Sidebar */}
      <section className='grid grid-cols-1 gap-8 lg:grid-cols-12'>
        <div className='space-y-14 lg:col-span-8'>
          {/* Editor's Pick */}
          {editorPickMain && (
            <div>
              <div className='mb-5 flex items-center justify-between'>
                <div>
                  <h2 className='text-xl font-extrabold text-katen-navy'>
                    Editor&apos;s Pick
                  </h2>
                  <WaveAccent />
                </div>
                <Link
                  href='/blog'
                  className='group inline-flex items-center gap-1 text-xs font-semibold text-katen-body transition-colors hover:text-katen-primary'
                >
                  View all
                  <ArrowRight
                    size={14}
                    className='transition-transform duration-200 group-hover:translate-x-0.5'
                  />
                </Link>
              </div>

              <div className='grid grid-cols-1 gap-6 rounded-2xl border border-katen-border bg-white p-5 shadow-katen-card md:grid-cols-12'>
                <div className='md:col-span-6'>
                  <Link
                    href={`/articles/${editorPickMain.slug}`}
                    className='group block'
                  >
                    <div className='relative h-52 overflow-hidden rounded-xl bg-katen-surface'>
                      {editorPickMain.image && (
                        <Image
                          src={editorPickMain.image}
                          alt={editorPickMain.title}
                          fill
                          sizes='(max-width: 768px) 100vw, 33vw'
                          className='object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105'
                        />
                      )}
                      <span className='absolute left-3 top-3 rounded-full bg-katen-gradient px-3 py-1 text-[11px] font-semibold text-white'>
                        {getCategoryLabel(editorPickMain)}
                      </span>
                    </div>
                    <p className='mt-3.5 text-xs text-katen-body'>
                      {editorPickMain.author?.name || 'EWH Editorial'} •{' '}
                      {formatArticleDate(editorPickMain)}
                    </p>
                    <h3 className='mt-1.5 text-lg font-bold leading-snug text-katen-navy transition-colors group-hover:text-katen-primary'>
                      {editorPickMain.title}
                    </h3>
                    {editorPickMain.excerpt && (
                      <p className='mt-2 line-clamp-2 text-sm text-katen-body'>
                        {editorPickMain.excerpt}
                      </p>
                    )}
                  </Link>
                </div>

                <div className='divide-y divide-katen-border md:col-span-6'>
                  {editorPickSide.map((item) => (
                    <Link
                      key={item.id}
                      href={`/articles/${item.slug}`}
                      className='group flex items-center gap-3.5 py-3.5 transition-colors first:pt-0 last:pb-0'
                    >
                      <div className='relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-katen-surface'>
                        {item.image && (
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            sizes='80px'
                            className='object-cover object-top transition-transform duration-300 group-hover:scale-105'
                          />
                        )}
                      </div>
                      <div className='min-w-0'>
                        <h4 className='line-clamp-2 text-sm font-bold text-katen-navy transition-colors group-hover:text-katen-primary'>
                          {item.title}
                        </h4>
                        <p className='mt-1 text-xs text-katen-body'>
                          {formatArticleDate(item)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Mid-Feed AdSense Strip */}
          {adSlot && (
            <div className='rounded-2xl border border-katen-border bg-white p-4 shadow-katen-card'>
              <p className='mb-2 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-katen-body'>
                Sponsored
              </p>
              <AdBanner adSlot={adSlot} />
            </div>
          )}

          {/* Trending Grid */}
          {trendingArticles.length > 0 && (
            <div>
              <div className='mb-5'>
                <h2 className='text-xl font-extrabold text-katen-navy'>
                  Trending
                </h2>
                <WaveAccent />
              </div>

              <div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
                {trendingArticles.map((article) => (
                  <article
                    key={article.id}
                    className='group overflow-hidden rounded-2xl border border-katen-border bg-white shadow-katen-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl'
                  >
                    <Link href={`/articles/${article.slug}`} className='block'>
                      <div className='relative h-48 overflow-hidden bg-katen-surface'>
                        {article.image && (
                          <Image
                            src={article.image}
                            alt={article.title}
                            fill
                            sizes='(max-width: 640px) 100vw, 50vw'
                            className='object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105'
                          />
                        )}
                        <span className='absolute left-3 top-3 rounded-full bg-katen-gradient px-3 py-1 text-[11px] font-semibold text-white'>
                          {getCategoryLabel(article)}
                        </span>
                      </div>
                      <div className='p-5'>
                        <p className='text-xs text-katen-body'>
                          {article.author?.name || 'EWH Team'} •{' '}
                          {formatArticleDate(article)}
                        </p>
                        <h3 className='mt-2 line-clamp-2 text-base font-bold text-katen-navy transition-colors group-hover:text-katen-primary'>
                          {article.title}
                        </h3>
                        {article.excerpt && (
                          <p className='mt-2 line-clamp-2 text-sm text-katen-body'>
                            {article.excerpt}
                          </p>
                        )}
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Latest Posts */}
          {latestArticles.length > 0 && (
            <div>
              <div className='mb-5'>
                <h2 className='text-xl font-extrabold text-katen-navy'>
                  Latest Posts
                </h2>
                <WaveAccent />
              </div>

              <div className='space-y-5 rounded-2xl border border-katen-border bg-white p-5 shadow-katen-card sm:p-6'>
                {latestArticles.map((article) => (
                  <article
                    key={article.id}
                    className='group flex flex-col gap-4 border-b border-katen-border pb-5 last:border-b-0 last:pb-0 sm:flex-row sm:items-center'
                  >
                    <Link
                      href={`/articles/${article.slug}`}
                      className='relative h-44 w-full shrink-0 overflow-hidden rounded-xl bg-katen-surface sm:h-28 sm:w-44'
                    >
                      {article.image && (
                        <Image
                          src={article.image}
                          alt={article.title}
                          fill
                          sizes='180px'
                          className='object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105'
                        />
                      )}
                    </Link>

                    <div className='min-w-0 flex-1'>
                      <div className='flex flex-wrap items-center gap-2 text-xs text-katen-body'>
                        <span className='rounded-full bg-katen-surface px-2.5 py-0.5 font-semibold text-katen-primary'>
                          {getCategoryLabel(article)}
                        </span>
                        <span>•</span>
                        <span>{formatArticleDate(article)}</span>
                      </div>
                      <Link href={`/articles/${article.slug}`}>
                        <h3 className='mt-2 text-lg font-bold text-katen-navy transition-colors group-hover:text-katen-primary'>
                          {article.title}
                        </h3>
                      </Link>
                      {article.excerpt && (
                        <p className='mt-1.5 line-clamp-2 text-sm text-katen-body'>
                          {article.excerpt}
                        </p>
                      )}
                      <div className='mt-3 flex items-center gap-4 text-xs text-katen-body'>
                        <span className='inline-flex items-center gap-1'>
                          <Heart size={13} /> {article.likes ?? 0}
                        </span>
                        <span className='inline-flex items-center gap-1'>
                          <MessageCircle size={13} />{' '}
                          {article.commentsCount ?? 0}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <aside className='space-y-7 lg:col-span-4'>
          <div className='rounded-2xl border border-katen-border bg-white p-6 text-center shadow-katen-card'>
            <p className='text-2xl font-extrabold text-katen-navy'>
              ewhamza<span className='text-katen-primary'>.</span>
            </p>
            <div className='flex justify-center'>
              <WaveAccent />
            </div>
            <p className='mt-3 text-sm leading-relaxed text-katen-body'>
              Notes, guides, and exam resources crafted for students and curious
              minds.
            </p>
          </div>

          <div className='rounded-2xl border border-katen-border bg-white p-6 shadow-katen-card'>
            <h2 className='text-lg font-extrabold text-katen-navy'>
              Explore Topics
            </h2>
            <WaveAccent />
            <ul className='mt-4 divide-y divide-katen-border'>
              {topics.map((topic) => (
                <li key={topic.slug}>
                  <Link
                    href={`/topics/${topic.slug}`}
                    className='group flex items-center justify-between py-3 text-sm font-medium text-katen-navy transition-colors hover:text-katen-primary'
                  >
                    <span className='flex items-center gap-2'>
                      <ChevronRight
                        size={14}
                        className='text-katen-primary transition-transform duration-200 group-hover:translate-x-0.5'
                      />
                      {topic.name}
                    </span>
                    {typeof topic.count === 'number' && (
                      <span className='text-xs text-katen-body'>
                        ({topic.count})
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <NewsletterCard />

          {adSlot && (
            <div className='rounded-2xl border border-katen-border bg-white p-4 shadow-katen-card'>
              <p className='mb-2 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-katen-body'>
                Sponsored
              </p>
              <AdBanner adSlot={adSlot} />
            </div>
          )}
        </aside>
      </section>
    </div>
  )
}
