'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Home,
  Sparkles,
  Users,
  Bookmark,
  Hash,
  Plus,
  PenLine,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  Menu,
  X,
} from 'lucide-react'

type HomeNavbarProps = {
  user?: {
    name?: string | null
    email?: string | null
    image?: string | null
  } | null
}

const topics = [
  { name: 'Mathematics', slug: 'mathematics' },
  { name: 'Physics', slug: 'physics' },
  { name: 'Chemistry', slug: 'chemistry' },
  { name: 'Biology', slug: 'biology' },
  { name: 'Computer Science', slug: 'computer-science' },
]

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'For You', href: '/for-you', icon: Sparkles },
  { name: 'Following', href: '/following', icon: Users },
  { name: 'Library', href: '/library', icon: Bookmark },
]

const HIDDEN_ROUTES = ['/login', '/signup']

export default function HomeNavbar({ user }: HomeNavbarProps) {
  const pathname = usePathname()

  const [isScrolled, setIsScrolled] = useState(false)
  const [isTopicsOpen, setIsTopicsOpen] = useState(false)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  const topicsRef = useRef<HTMLDivElement>(null)

  const isHiddenRoute =
    pathname === '/login' ||
    pathname === '/signup' ||
    pathname === '/write' ||
    HIDDEN_ROUTES.some((route) => pathname?.startsWith(`${route}/`))

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  const isTopicActive = isActive('/topics')

  const displayName = user?.name || 'Your Profile'
  const initials = displayName
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  useEffect(() => {
    if (isHiddenRoute) return
    const onScroll = () => setIsScrolled(window.scrollY > 16)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isHiddenRoute])

  useEffect(() => {
    setIsTopicsOpen(false)
    setIsDrawerOpen(false)
  }, [pathname])

  useEffect(() => {
    if (isHiddenRoute) return
    const onClickOutside = (e: MouseEvent) => {
      if (topicsRef.current && !topicsRef.current.contains(e.target as Node)) {
        setIsTopicsOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [isHiddenRoute])

  if (isHiddenRoute) {
    return null
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'border-b border-katen-border bg-white/95 shadow-katen-card backdrop-blur-xl'
            : 'border-b border-katen-border/70 bg-white/90 backdrop-blur-md'
        }`}
      >
        <div className='mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6'>
          <Link href='/' className='group flex shrink-0 items-center gap-2.5'>
            <div className='flex h-10 w-10 items-center justify-center rounded-full bg-katen-gradient text-white shadow-katen-btn transition-transform group-hover:scale-105'>
              <GraduationCap size={20} strokeWidth={2.2} />
            </div>
            <div className='leading-tight'>
              <p className='text-[15px] font-extrabold tracking-tight text-katen-navy'>
                Education
                <span className='ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-katen-primary' />
              </p>
              <p className='text-[11px] font-semibold text-katen-body'>
                With Hamza
              </p>
            </div>
          </Link>

          <nav className='hidden items-center gap-1 lg:flex'>
            {navigation.map((item) => {
              const Icon = item.icon
              const active = isActive(item.href)

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold transition-all ${
                    active
                      ? 'bg-katen-gradient text-white shadow-katen-btn'
                      : 'text-katen-body hover:bg-katen-surface hover:text-katen-navy'
                  }`}
                >
                  <Icon size={15} strokeWidth={active ? 2.4 : 2} />
                  <span>{item.name}</span>
                  {item.name === 'For You' && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase ${
                        active
                          ? 'bg-white/25 text-white'
                          : 'bg-katen-secondary/20 text-katen-primary'
                      }`}
                    >
                      AI
                    </span>
                  )}
                </Link>
              )
            })}

            <div ref={topicsRef} className='relative'>
              <button
                type='button'
                onClick={() => setIsTopicsOpen((prev) => !prev)}
                className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold transition-all ${
                  isTopicActive || isTopicsOpen
                    ? 'bg-katen-gradient text-white shadow-katen-btn'
                    : 'text-katen-body hover:bg-katen-surface hover:text-katen-navy'
                }`}
              >
                <Hash size={15} />
                <span>Topics</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform ${isTopicsOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {isTopicsOpen && (
                <div className='absolute left-0 mt-2 w-60 rounded-2xl border border-katen-border bg-white p-2 shadow-katen-card'>
                  {topics.map((topic) => (
                    <Link
                      key={topic.slug}
                      href={`/topics/${topic.slug}`}
                      className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-medium transition ${
                        isActive(`/topics/${topic.slug}`)
                          ? 'bg-katen-surface font-semibold text-katen-primary'
                          : 'text-katen-navy hover:bg-katen-surface'
                      }`}
                    >
                      <Hash size={15} className='text-katen-primary' />
                      <span>{topic.name}</span>
                    </Link>
                  ))}

                  <div className='my-1.5 h-px bg-katen-border' />

                  <Link
                    href='/topics'
                    className='flex items-center justify-between rounded-xl px-3 py-2.5 text-[13px] font-semibold text-katen-primary transition hover:bg-katen-surface'
                  >
                    <span className='flex items-center gap-2'>
                      <Plus size={15} />
                      Explore all topics
                    </span>
                    <ChevronRight size={14} />
                  </Link>
                </div>
              )}
            </div>
          </nav>

          <div className='flex items-center gap-2'>
            <Link
              href='/write'
              aria-label='Write an article'
              title='Write an article'
              className='hidden h-10 w-10 items-center justify-center rounded-full bg-katen-gradient text-white shadow-katen-btn transition hover:bg-katen-gradient-hover active:scale-95 sm:inline-flex'
            >
              <PenLine size={16} />
            </Link>
            <Link
              href='/profile'
              aria-label={displayName}
              title={displayName}
              className={`hidden h-10 w-10 items-center justify-center rounded-full border transition md:inline-flex ${
                isActive('/profile')
                  ? 'border-katen-primary bg-katen-surface text-katen-primary'
                  : 'border-katen-border bg-white text-katen-navy hover:border-katen-primary/40'
              }`}
            >
              {user?.image ? (
                <img
                  src={user.image}
                  alt={displayName}
                  className='h-8 w-8 rounded-full object-cover'
                />
              ) : (
                <span className='flex h-8 w-8 items-center justify-center rounded-full bg-katen-gradient text-[11px] font-bold text-white'>
                  {initials}
                </span>
              )}
            </Link>

            <button
              type='button'
              onClick={() => setIsDrawerOpen((prev) => !prev)}
              aria-label='Open menu'
              className='flex h-10 w-10 items-center justify-center rounded-full border border-katen-border bg-white text-katen-navy transition hover:bg-katen-surface lg:hidden'
            >
              {isDrawerOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {isDrawerOpen && (
          <div className='border-t border-katen-border bg-white shadow-katen-card lg:hidden'>
            <div className='mx-auto max-w-7xl space-y-4 px-4 py-4'>
              <div>
                <p className='mb-2 px-2 text-[10px] font-bold uppercase tracking-[0.18em] text-katen-body'>
                  Explore Topics
                </p>
                <div className='flex flex-wrap gap-2'>
                  {topics.map((topic) => (
                    <Link
                      key={topic.slug}
                      href={`/topics/${topic.slug}`}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                        isActive(`/topics/${topic.slug}`)
                          ? 'border-transparent bg-katen-gradient text-white shadow-katen-btn'
                          : 'border-katen-border bg-white text-katen-navy hover:bg-katen-surface'
                      }`}
                    >
                      <Hash size={13} />
                      {topic.name}
                    </Link>
                  ))}
                  <Link
                    href='/topics'
                    className='inline-flex items-center gap-1 rounded-full bg-katen-surface px-3.5 py-1.5 text-xs font-semibold text-katen-primary'
                  >
                    <Plus size={13} />
                    All Topics
                  </Link>
                </div>
              </div>

              <div className='flex items-center justify-between border-t border-katen-border pt-3'>
                <Link
                  href='/profile'
                  aria-label={displayName}
                  title={displayName}
                  className='flex h-10 w-10 items-center justify-center rounded-full border border-katen-border bg-white text-katen-navy transition hover:border-katen-primary/40'
                >
                  {user?.image ? (
                    <img
                      src={user.image}
                      alt={displayName}
                      className='h-8 w-8 rounded-full object-cover'
                    />
                  ) : (
                    <span className='flex h-8 w-8 items-center justify-center rounded-full bg-katen-gradient text-xs font-bold text-white'>
                      {initials}
                    </span>
                  )}
                </Link>

                <Link
                  href='/write'
                  className='inline-flex items-center gap-1.5 rounded-full bg-katen-gradient px-4 py-2 text-xs font-semibold text-white shadow-katen-btn'
                >
                  <PenLine size={14} />
                  Write an article
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <nav className='fixed inset-x-3 bottom-3 z-50 lg:hidden'>
        <div className='mx-auto flex max-w-md items-center justify-between rounded-[24px] border border-katen-border bg-white/95 px-1.5 py-1.5 shadow-katen-card backdrop-blur-xl'>
          {navigation.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`relative flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-2 text-[10px] font-semibold transition ${
                  active
                    ? 'bg-katen-gradient text-white shadow-katen-btn'
                    : 'text-katen-body hover:bg-katen-surface hover:text-katen-navy'
                }`}
              >
                <Icon size={17} strokeWidth={active ? 2.4 : 1.9} />
                <span>{item.name === 'Library' ? 'Saved' : item.name}</span>
                {item.name === 'For You' && !active && (
                  <span className='absolute right-2.5 top-1.5 h-1.5 w-1.5 rounded-full bg-katen-primary' />
                )}
              </Link>
            )
          })}

          <Link
            href='/write'
            aria-label='Write an article'
            className='ml-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-katen-gradient text-white shadow-katen-btn transition hover:bg-katen-gradient-hover active:scale-95'
          >
            <PenLine size={18} />
          </Link>
        </div>
      </nav>
    </>
  )
}
