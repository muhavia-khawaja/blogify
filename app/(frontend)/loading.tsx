'use client'

import React from 'react'
import { usePathname } from 'next/navigation'
import {
  Award,
  BookOpen,
  GraduationCap,
  KeyRound,
  Mail,
  PenTool,
  Sparkles,
  User,
} from 'lucide-react'

type RouteVariant = 'auth' | 'studio' | 'profile' | 'portal' | 'editorial'

type RouteIconKey = 'key' | 'user' | 'pen' | 'award' | 'mail' | 'book' | 'cap'

type RouteConfig = {
  badge: string
  title: string
  subtitle: string
  accent: string
  icon: RouteIconKey
  variant: RouteVariant
}

function RouteIcon({
  name,
  className = 'h-5 w-5',
}: {
  name: RouteIconKey
  className?: string
}) {
  switch (name) {
    case 'key':
      return <KeyRound className={className} />
    case 'user':
      return <User className={className} />
    case 'pen':
      return <PenTool className={className} />
    case 'award':
      return <Award className={className} />
    case 'mail':
      return <Mail className={className} />
    case 'book':
      return <BookOpen className={className} />
    default:
      return <GraduationCap className={className} />
  }
}

function getRouteConfig(pathname: string): RouteConfig {
  if (pathname === '/login' || pathname.startsWith('/login/')) {
    return {
      badge: 'Account Access',
      title: 'Signing you in',
      subtitle: 'Checking your session and opening your reading desk.',
      accent: 'from-katen-primary to-emerald-600',
      icon: 'key',
      variant: 'auth',
    }
  }

  if (pathname === '/signup' || pathname.startsWith('/signup/')) {
    return {
      badge: 'New Enrollment',
      title: 'Preparing registration',
      subtitle: 'Setting up your Education With Hamza account.',
      accent: 'from-emerald-600 to-katen-primary',
      icon: 'user',
      variant: 'auth',
    }
  }

  if (pathname === '/write' || pathname.startsWith('/write/')) {
    return {
      badge: 'Writer Studio',
      title: 'Opening editor',
      subtitle: 'Loading categories, topics, and your rich-text workspace.',
      accent: 'from-katen-primary to-teal-700',
      icon: 'pen',
      variant: 'studio',
    }
  }

  if (pathname === '/profile' || pathname.startsWith('/profile/')) {
    return {
      badge: 'Author Space',
      title: 'Loading profile',
      subtitle: 'Fetching your published articles, stats, and preferences.',
      accent: 'from-emerald-700 to-katen-primary',
      icon: 'user',
      variant: 'profile',
    }
  }

  if (pathname === '/result' || pathname.startsWith('/result/')) {
    return {
      badge: 'AJK Board Portal',
      title: 'Preparing result lookup',
      subtitle: 'Connecting to the examination search interface.',
      accent: 'from-katen-primary to-emerald-500',
      icon: 'award',
      variant: 'portal',
    }
  }

  if (pathname === '/contact' || pathname.startsWith('/contact/')) {
    return {
      badge: 'Contact Studio',
      title: 'Opening inquiry desk',
      subtitle: 'Getting direct channels and message form ready.',
      accent: 'from-teal-700 to-katen-primary',
      icon: 'mail',
      variant: 'editorial',
    }
  }

  if (
    pathname === '/for-you' ||
    pathname === '/following' ||
    pathname === '/library' ||
    pathname.startsWith('/library/') ||
    pathname.startsWith('/topics') ||
    pathname.startsWith('/articles') ||
    pathname.startsWith('/blog') ||
    pathname === '/latest'
  ) {
    return {
      badge: 'Editorial Feed',
      title: 'Curating stories',
      subtitle: 'Pulling fresh notes, guides, and study resources.',
      accent: 'from-katen-primary to-emerald-600',
      icon: 'book',
      variant: 'editorial',
    }
  }

  return {
    badge: 'Education With Hamza',
    title: 'Loading page',
    subtitle: 'Polishing your view in the Katen workspace.',
    accent: 'from-katen-primary to-emerald-600',
    icon: 'cap',
    variant: 'editorial',
  }
}

export default function Loading(): React.JSX.Element {
  const pathname = usePathname() || '/'
  const config = getRouteConfig(pathname)

  if (config.variant === 'auth') {
    return (
      <div className='flex min-h-[100dvh] items-center justify-center bg-bgPrimary px-4 text-katen-navy'>
        <div className='w-full max-w-sm rounded-2xl border border-katen-border bg-white p-7 text-center shadow-katen-card'>
          <div className='mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-katen-gradient text-white shadow-katen-btn'>
            <RouteIcon name={config.icon} className='h-5 w-5 animate-pulse' />
          </div>
          <p className='mt-4 text-[10px] font-extrabold uppercase tracking-[0.22em] text-katen-primary'>
            {config.badge}
          </p>
          <h1 className='mt-1.5 text-lg font-extrabold text-katen-navy'>
            {config.title}
          </h1>
          <p className='mt-1 text-xs text-katen-body'>{config.subtitle}</p>
          <div className='mt-5 h-1.5 w-full overflow-hidden rounded-full bg-katen-surface'>
            <div className='h-full w-1/2 animate-pulse rounded-full bg-katen-gradient' />
          </div>
        </div>
      </div>
    )
  }

  if (config.variant === 'studio') {
    return (
      <div className='min-h-screen bg-bgPrimary px-4 py-8 text-katen-navy sm:px-6 lg:px-8'>
        <div className='mx-auto max-w-5xl space-y-6'>
          <div className='flex items-center justify-between rounded-2xl border border-katen-border bg-white px-5 py-4 shadow-katen-card'>
            <div className='flex items-center gap-3'>
              <div className='flex h-9 w-9 items-center justify-center rounded-full bg-katen-gradient text-white shadow-katen-btn'>
                <RouteIcon name={config.icon} className='h-4 w-4' />
              </div>
              <div>
                <p className='text-[10px] font-extrabold uppercase tracking-[0.2em] text-katen-primary'>
                  {config.badge}
                </p>
                <p className='text-sm font-bold text-katen-navy'>
                  {config.title}
                </p>
              </div>
            </div>
            <span className='h-2.5 w-2.5 animate-ping rounded-full bg-katen-primary' />
          </div>

          <div className='h-44 animate-pulse rounded-2xl border border-katen-border bg-white shadow-katen-card' />
          <div className='h-24 animate-pulse rounded-2xl border border-katen-border bg-white shadow-katen-card' />
          <div className='grid gap-4 sm:grid-cols-2'>
            <div className='h-20 animate-pulse rounded-2xl border border-katen-border bg-white shadow-katen-card' />
            <div className='h-20 animate-pulse rounded-2xl border border-katen-border bg-white shadow-katen-card' />
          </div>
        </div>
      </div>
    )
  }

  if (config.variant === 'profile') {
    return (
      <div className='min-h-screen bg-bgPrimary text-katen-navy'>
        <div className='border-b border-katen-border bg-white'>
          <div className='mx-auto flex max-w-[1180px] flex-col gap-5 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8'>
            <div className='h-24 w-24 shrink-0 animate-pulse rounded-full bg-katen-surface ring-4 ring-katen-surface' />
            <div className='flex-1 space-y-2.5'>
              <div className='inline-flex items-center gap-1.5 rounded-full bg-katen-surface px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-katen-primary'>
                <RouteIcon name={config.icon} className='h-3.5 w-3.5' />
                {config.badge}
              </div>
              <div className='h-7 w-56 animate-pulse rounded-lg bg-katen-surface' />
              <div className='h-4 w-40 animate-pulse rounded-md bg-katen-surface' />
            </div>
          </div>
        </div>

        <div className='mx-auto max-w-[1180px] space-y-6 px-4 py-8 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-2 gap-4 sm:grid-cols-4'>
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className='h-24 animate-pulse rounded-2xl border border-katen-border bg-white shadow-katen-card'
              />
            ))}
          </div>
          <div className='space-y-4'>
            <div className='h-36 animate-pulse rounded-2xl border border-katen-border bg-white shadow-katen-card' />
            <div className='h-36 animate-pulse rounded-2xl border border-katen-border bg-white shadow-katen-card' />
          </div>
        </div>
      </div>
    )
  }

  if (config.variant === 'portal') {
    return (
      <div className='min-h-screen bg-bgPrimary text-katen-navy'>
        <div className='h-1.5 w-full bg-katen-gradient' />
        <div className='mx-auto max-w-[1180px] px-4 py-14 sm:px-6 lg:px-8'>
          <div className='mx-auto max-w-xl rounded-3xl border border-katen-border bg-white p-8 text-center shadow-katen-card'>
            <div className='mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-katen-surface text-katen-primary ring-1 ring-katen-border'>
              <RouteIcon name={config.icon} className='h-6 w-6 animate-pulse' />
            </div>
            <p className='mt-4 text-[10px] font-extrabold uppercase tracking-[0.22em] text-katen-primary'>
              {config.badge}
            </p>
            <h1 className='mt-1.5 text-2xl font-extrabold text-katen-navy'>
              {config.title}
            </h1>
            <p className='mt-2 text-sm text-katen-body'>{config.subtitle}</p>
            <div className='mt-6 h-12 w-full animate-pulse rounded-full bg-katen-surface' />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-bgPrimary px-4 py-10 text-katen-navy sm:px-6 lg:px-8'>
      <div className='mx-auto max-w-[1180px] space-y-6'>
        <div className='overflow-hidden rounded-2xl border border-katen-border bg-white shadow-katen-card'>
          <div className={`h-1.5 w-full bg-gradient-to-r ${config.accent}`} />
          <div className='flex items-center justify-between gap-4 px-6 py-5'>
            <div className='flex items-center gap-3.5'>
              <div className='flex h-11 w-11 items-center justify-center rounded-full bg-katen-gradient text-white shadow-katen-btn'>
                <RouteIcon name={config.icon} className='h-5 w-5' />
              </div>
              <div>
                <div className='inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-katen-primary'>
                  <Sparkles className='h-3 w-3' />
                  {config.badge}
                </div>
                <h1 className='text-lg font-extrabold text-katen-navy'>
                  {config.title}
                </h1>
                <p className='text-xs text-katen-body'>{config.subtitle}</p>
              </div>
            </div>
            <span className='hidden rounded-full bg-katen-surface px-3 py-1 text-[11px] font-bold text-katen-primary sm:inline-block'>
              {pathname}
            </span>
          </div>
        </div>

        <div className='grid gap-4 md:grid-cols-3'>
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className='h-56 animate-pulse rounded-2xl border border-katen-border bg-white shadow-katen-card'
            />
          ))}
        </div>
      </div>
    </div>
  )
}
