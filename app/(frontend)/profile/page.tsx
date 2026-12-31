import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronRight,
  FileText,
  Heart,
  MessageCircle,
  Pencil,
  Sparkles,
  UserPlus,
  Users,
} from 'lucide-react'

import AdBanner from '@/components/AdBanner'
import ActionToast from '@/components/ActionToast'
import { getMyProfile } from '@/utils/actions'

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

function formatJoinedDate(date?: Date | string | null) {
  if (!date) return 'Recently'
  const parsed = new Date(date)
  if (Number.isNaN(parsed.getTime())) return 'Recently'
  return parsed.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })
}

function formatShortDate(date?: Date | string | null) {
  if (!date) return 'Recent'
  const parsed = new Date(date)
  if (Number.isNaN(parsed.getTime())) return 'Recent'
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default async function ProfilePage({
  searchParams,
}: {
  searchParams?: Promise<{ updated?: string }>
}) {
  const profile = await getMyProfile()
  const params = searchParams ? await searchParams : undefined
  const adSlot = process.env.NEXT_PUBLIC_ADSENSE_SLOT

  if (!profile) {
    return (
      <div className='min-h-screen bg-bgPrimary px-4 py-16 sm:px-6 lg:px-8'>
        <div className='mx-auto max-w-xl'>
          <div className='relative overflow-hidden rounded-2xl border border-katen-border bg-white p-10 text-center shadow-katen-card'>
            <div className='h-1.5 w-full bg-katen-gradient' />

            <div className='mx-auto mt-6 flex h-16 w-16 items-center justify-center rounded-full bg-katen-gradient text-white shadow-katen-btn'>
              <Users className='h-7 w-7' />
            </div>

            <h1 className='mt-6 text-2xl font-extrabold tracking-tight text-katen-navy'>
              Login to view your profile
            </h1>
            <WaveAccent centered />

            <p className='mx-auto mt-4 max-w-md text-sm leading-relaxed text-katen-body'>
              Create your learning profile, publish articles, follow creators,
              and build your own reading space.
            </p>

            <div className='mt-7'>
              <Link
                href='/login'
                className='group inline-flex items-center gap-2 rounded-full bg-katen-gradient px-6 py-3 text-sm font-bold text-white shadow-katen-btn transition-all duration-200 hover:-translate-y-0.5 hover:bg-katen-gradient-hover active:scale-95'
              >
                Login
                <ArrowRight className='h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5' />
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const joinedDate = formatJoinedDate(profile.createdAt)
  const articles = Array.isArray(profile.articles) ? profile.articles : []

  return (
    <div className='min-h-screen bg-bgPrimary text-katen-navy'>
      <ActionToast
        initialMessage={
          params?.updated === '1' ? 'Profile updated successfully.' : undefined
        }
      />

      {/* Profile Header */}
      <section className='border-b border-katen-border bg-white'>
        <div className='mx-auto max-w-[1180px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12'>
          <div className='flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between'>
            <div className='flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7'>
              <div className='relative w-fit shrink-0'>
                {profile.image ? (
                  <Image
                    src={profile.image}
                    alt={profile.name || 'Profile'}
                    width={112}
                    height={112}
                    className='h-24 w-24 rounded-full object-cover object-top ring-4 ring-katen-surface sm:h-28 sm:w-28'
                  />
                ) : (
                  <div className='flex h-24 w-24 items-center justify-center rounded-full bg-katen-gradient text-3xl font-extrabold text-white shadow-katen-btn ring-4 ring-katen-surface sm:h-28 sm:w-28'>
                    {profile.name?.charAt(0)?.toUpperCase() || 'E'}
                  </div>
                )}
              </div>

              <div>
                <div className='flex flex-wrap items-center gap-2.5'>
                  <h1 className='text-3xl font-extrabold tracking-tight text-katen-navy sm:text-4xl'>
                    {profile.name}
                  </h1>

                  <span className='inline-flex items-center gap-1 rounded-full bg-katen-gradient px-3 py-1 text-[11px] font-bold text-white shadow-katen-btn'>
                    <Sparkles className='h-3 w-3' />
                    Creator
                  </span>
                </div>

                <p className='mt-1.5 text-sm text-katen-body'>
                  {profile.email}
                </p>
                <WaveAccent />

                <div className='mt-3 flex flex-wrap items-center gap-4 text-xs font-medium text-katen-body sm:text-sm'>
                  <span className='inline-flex items-center gap-1.5'>
                    <CalendarDays className='h-4 w-4 text-katen-primary' />
                    Joined {joinedDate}
                  </span>

                  <span className='inline-flex items-center gap-1.5'>
                    <BookOpen className='h-4 w-4 text-katen-primary' />
                    {profile._count.articles}{' '}
                    {profile._count.articles === 1 ? 'article' : 'articles'}
                  </span>
                </div>
              </div>
            </div>

            <Link
              href='/profile/edit'
              className='group inline-flex w-fit items-center justify-center gap-2 rounded-full border border-katen-border bg-white px-5 py-2.5 text-sm font-bold text-katen-navy shadow-katen-card transition-all duration-200 hover:-translate-y-0.5 hover:border-katen-primary/40 hover:bg-katen-surface hover:text-katen-primary active:scale-95'
            >
              <Pencil className='h-4 w-4 transition-transform duration-200 group-hover:-rotate-6' />
              Edit profile
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className='mx-auto max-w-[1180px] px-4 pt-7 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-2 overflow-hidden rounded-2xl border border-katen-border bg-white shadow-katen-card sm:grid-cols-4'>
          <Stat
            icon={<FileText className='h-5 w-5' />}
            value={profile._count.articles}
            label='Articles'
          />

          <Stat
            icon={<Users className='h-5 w-5' />}
            value={profile._count.followers}
            label='Followers'
          />

          <Stat
            icon={<UserPlus className='h-5 w-5' />}
            value={profile._count.following}
            label='Following'
          />

          <Stat
            icon={<Heart className='h-5 w-5' />}
            value={profile._count.likes}
            label='Liked'
          />
        </div>
      </section>

      {/* Main Feed + Sidebar */}
      <main className='mx-auto max-w-[1180px] px-4 py-10 sm:px-6 lg:px-8'>
        <div className='grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]'>
          <section>
            <div className='mb-6 flex items-end justify-between gap-4'>
              <div>
                <p className='text-[11px] font-bold uppercase tracking-[0.18em] text-katen-primary'>
                  Your writing
                </p>

                <h2 className='mt-1 text-2xl font-extrabold text-katen-navy'>
                  Published articles
                </h2>
                <WaveAccent />
              </div>

              <Link
                href='/write'
                className='group hidden items-center gap-1.5 rounded-full bg-katen-gradient px-4 py-2 text-xs font-bold text-white shadow-katen-btn transition-all duration-200 hover:-translate-y-0.5 hover:bg-katen-gradient-hover sm:inline-flex'
              >
                Write article
                <ArrowRight className='h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5' />
              </Link>
            </div>

            {articles.length === 0 ? (
              <div className='rounded-2xl border border-dashed border-katen-border bg-white px-6 py-14 text-center shadow-katen-card'>
                <div className='mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-katen-gradient text-white shadow-katen-btn'>
                  <Sparkles className='h-7 w-7' />
                </div>

                <h3 className='mt-5 text-lg font-extrabold text-katen-navy'>
                  Your first article starts here
                </h3>
                <WaveAccent centered />

                <p className='mx-auto mt-3 max-w-md text-sm leading-relaxed text-katen-body'>
                  Share what you know, explain something useful, or publish your
                  learning journey with the Education With Hamza community.
                </p>

                <Link
                  href='/write'
                  className='group mt-7 inline-flex items-center gap-2 rounded-full bg-katen-gradient px-6 py-3 text-sm font-bold text-white shadow-katen-btn transition-all duration-200 hover:-translate-y-0.5 hover:bg-katen-gradient-hover active:scale-95'
                >
                  Write your first article
                  <ArrowRight className='h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5' />
                </Link>
              </div>
            ) : (
              <div className='space-y-4'>
                {articles.map((article: any) => (
                  <article
                    key={article.id}
                    className='group overflow-hidden rounded-2xl border border-katen-border bg-white shadow-katen-card transition-all duration-300 hover:-translate-y-1 hover:border-katen-primary/35 hover:shadow-xl'
                  >
                    <Link
                      href={`/articles/${article.slug}`}
                      className='flex flex-col sm:flex-row'
                    >
                      {article.image ? (
                        <div className='relative h-48 w-full shrink-0 overflow-hidden bg-katen-surface sm:h-auto sm:w-56'>
                          <Image
                            src={article.image}
                            alt={article.title}
                            fill
                            sizes='(max-width: 640px) 100vw, 224px'
                            className='object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105'
                          />
                        </div>
                      ) : (
                        <div className='flex h-36 w-full shrink-0 items-center justify-center bg-katen-gradient sm:h-auto sm:w-56'>
                          <BookOpen className='h-10 w-10 text-white/85' />
                        </div>
                      )}

                      <div className='flex min-w-0 flex-1 flex-col justify-between p-5 sm:p-6'>
                        <div>
                          <div className='mb-3 flex flex-wrap items-center gap-2'>
                            {article.category && (
                              <span className='rounded-full bg-katen-gradient px-3 py-1 text-[11px] font-semibold text-white'>
                                {article.category.title}
                              </span>
                            )}

                            {article.featured && (
                              <span className='rounded-full border border-katen-border bg-katen-surface px-3 py-1 text-[11px] font-semibold text-katen-primary'>
                                Featured
                              </span>
                            )}
                          </div>

                          <h3 className='line-clamp-2 text-xl font-extrabold leading-snug text-katen-navy transition-colors duration-200 group-hover:text-katen-primary'>
                            {article.title}
                          </h3>

                          {article.short_desc && (
                            <p className='mt-2 line-clamp-2 text-sm leading-relaxed text-katen-body'>
                              {article.short_desc}
                            </p>
                          )}
                        </div>

                        <div className='mt-5 flex flex-wrap items-center gap-4 border-t border-katen-border pt-3.5 text-xs font-medium text-katen-body'>
                          <span>{formatShortDate(article.createdAt)}</span>

                          {article.readTime ? (
                            <>
                              <span className='h-1 w-1 rounded-full bg-katen-border' />
                              <span>{article.readTime} min read</span>
                            </>
                          ) : null}

                          <span className='h-1 w-1 rounded-full bg-katen-border' />

                          <span className='inline-flex items-center gap-1'>
                            <Heart className='h-3.5 w-3.5 text-katen-primary' />
                            {article._count?.likes ?? 0}
                          </span>

                          <span className='inline-flex items-center gap-1'>
                            <MessageCircle className='h-3.5 w-3.5' />
                            {article._count?.reviews ?? 0}
                          </span>
                        </div>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            )}
          </section>

          <aside className='space-y-6 lg:sticky lg:top-24 lg:self-start'>
            <div className='rounded-2xl border border-katen-border bg-white p-6 shadow-katen-card'>
              <div className='flex items-center gap-3'>
                <div className='flex h-10 w-10 items-center justify-center rounded-full bg-katen-surface text-katen-primary'>
                  <Sparkles className='h-5 w-5' />
                </div>

                <div>
                  <h3 className='font-extrabold text-katen-navy'>
                    Your learning space
                  </h3>
                  <WaveAccent />
                </div>
              </div>

              <p className='mt-4 text-sm leading-relaxed text-katen-body'>
                Build your profile by writing useful articles, following
                interesting creators, and exploring topics that matter to you.
              </p>

              <Link
                href='/topics'
                className='group mt-5 flex items-center justify-between rounded-full bg-katen-surface px-4 py-3 text-xs font-bold text-katen-navy transition-all duration-200 hover:bg-katen-gradient hover:text-white hover:shadow-katen-btn'
              >
                <span>Explore topics</span>
                <ArrowRight className='h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5' />
              </Link>
            </div>

            <div className='rounded-2xl border border-katen-border bg-white p-6 shadow-katen-card'>
              <h3 className='font-extrabold text-katen-navy'>Quick access</h3>
              <WaveAccent />

              <div className='mt-4 space-y-1'>
                <ProfileLink
                  href='/library/liked'
                  icon={<Heart className='h-4 w-4 text-katen-primary' />}
                  label='Liked articles'
                  count={profile._count.likes}
                />

                <ProfileLink
                  href='/following'
                  icon={<Users className='h-4 w-4 text-katen-primary' />}
                  label='Following'
                  count={profile._count.following}
                />

                <ProfileLink
                  href='/topics'
                  icon={<Sparkles className='h-4 w-4 text-katen-primary' />}
                  label='Topics'
                  count={profile._count.topicFollows}
                />
              </div>
            </div>

            {adSlot && (
              <div className='rounded-2xl border border-katen-border bg-white p-4 shadow-katen-card'>
                <p className='mb-2 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-katen-body'>
                  Sponsored
                </p>
                <AdBanner adSlot={adSlot} />
              </div>
            )}
          </aside>
        </div>
      </main>
    </div>
  )
}

function Stat({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode
  value: number
  label: string
}) {
  return (
    <div className='group border-b border-katen-border p-5 text-center transition-colors hover:bg-katen-surface/50 sm:border-b-0 sm:border-r last:border-r-0'>
      <div className='mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-katen-surface text-katen-primary transition-transform duration-200 group-hover:scale-105'>
        {icon}
      </div>

      <p className='mt-2.5 text-xl font-extrabold text-katen-navy'>{value}</p>

      <p className='mt-0.5 text-xs font-medium text-katen-body'>{label}</p>
    </div>
  )
}

function ProfileLink({
  href,
  icon,
  label,
  count,
}: {
  href: string
  icon: React.ReactNode
  label: string
  count: number
}) {
  return (
    <Link
      href={href}
      className='group flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium text-katen-navy transition-colors hover:bg-katen-surface hover:text-katen-primary'
    >
      <span className='flex items-center gap-3'>
        {icon}
        {label}
      </span>

      <span className='inline-flex items-center gap-1.5 text-xs font-bold text-katen-body transition-colors group-hover:text-katen-primary'>
        {count}
        <ChevronRight className='h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5' />
      </span>
    </Link>
  )
}
