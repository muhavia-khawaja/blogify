'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  FileText,
  Tags,
  MessageSquare,
  LogOut,
  Menu,
  X,
  Zap,
  MessageCircle,
  User,
  ChevronRight,
  Settings,
  MoreHorizontal,
  Lock,
  Image,
} from 'lucide-react'
import { logout } from '@/utils/actions'

interface NavItem {
  name: string
  href: string
  icon: React.ElementType
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isMoreOpen, setIsMoreOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  const pathname = usePathname()

  const isLoginPage = pathname === '/login' || pathname === '/control/login'

  const navItems: NavItem[] = [
    {
      name: 'Dashboard',
      href: '/control',
      icon: LayoutDashboard,
    },
    {
      name: 'Articles',
      href: '/control/articles',
      icon: FileText,
    },
    {
      name: 'Categories',
      href: '/control/categories',
      icon: Tags,
    },
    {
      name: 'Reviews',
      href: '/control/reviews',
      icon: MessageSquare,
    },
    {
      name: 'Contacts',
      href: '/control/contacts',
      icon: MessageCircle,
    },
    {
      name: 'Authors',
      href: '/control/author',
      icon: User,
    },
    {
      name: 'Settings',
      href: '/control/settings',
      icon: Settings,
    },
    {
      name: 'AI Write',
      href: '/control/ai-article',
      icon: Zap,
    },
    {
      name: 'AI Images',
      href: '/control/ai-images',
      icon: Image,
    },
    {
      name: 'Newsletter',
      href: '/control/newsletter',
      icon: MessageCircle,
    },
  ]

  const mobileDockItems: NavItem[] = [
    navItems[0],
    navItems[1],
    navItems[3],
    navItems[4],
  ]

  const mobileMoreItems: NavItem[] = [
    navItems[2],
    navItems[5],
    navItems[6],
    navItems[7],
    navItems[8],
    navItems[9],
  ]

  const isActive = (path: string) => {
    if (path === '/control') {
      return pathname === '/control'
    }

    return pathname === path || pathname.startsWith(`${path}/`)
  }

  const handleLogout = async () => {
    try {
      await logout()
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  const closeMobileMenus = () => {
    setIsSidebarOpen(false)
    setIsMoreOpen(false)
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    setIsSidebarOpen(false)
    setIsMoreOpen(false)
  }, [pathname])

  useEffect(() => {
    if (isSidebarOpen || isMoreOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [isSidebarOpen, isMoreOpen])

  if (isLoginPage) {
    return (
      <div className='min-h-screen bg-katen-surface text-katen-navy'>
        {children}
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-[#FAFBFD] text-katen-navy'>
      {/* Desktop Sidebar */}
      <aside className='fixed inset-y-0 left-0 z-50 hidden w-72 flex-col border-r border-katen-border bg-white xl:flex'>
        <div className='border-b border-katen-border p-7'>
          <Link
            href='/control'
            className='group inline-flex items-center gap-3'
          >
            <div className='flex h-9 w-9 items-center justify-center rounded-full bg-katen-gradient text-white shadow-katen-btn'>
              <Lock size={16} strokeWidth={2.5} />
            </div>
            <div>
              <p className='text-lg font-bold tracking-tight text-katen-navy'>
                Admin<span className='text-katen-primary'>.</span>
              </p>
              <p className='text-[10px] font-semibold uppercase tracking-[0.2em] text-katen-body'>
                Control Panel
              </p>
            </div>
          </Link>
        </div>

        <nav className='flex-1 space-y-1.5 overflow-y-auto px-5 py-7'>
          <p className='mb-4 px-3 text-[10px] font-bold uppercase tracking-[0.25em] text-katen-body'>
            Navigation
          </p>

          {navItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center justify-between rounded-full px-4 py-3 transition-all duration-200 ${
                  active
                    ? 'bg-katen-gradient text-white shadow-katen-btn'
                    : 'text-katen-body hover:bg-katen-surface hover:text-katen-navy'
                }`}
              >
                <div className='flex items-center gap-3'>
                  <Icon
                    size={19}
                    strokeWidth={active ? 2.5 : 2}
                    className={
                      active
                        ? 'text-white'
                        : 'transition-transform group-hover:translate-x-0.5'
                    }
                  />

                  <span className='text-sm font-semibold'>{item.name}</span>
                </div>

                {active && <ChevronRight size={17} className='opacity-90' />}
              </Link>
            )
          })}
        </nav>

        <div className='border-t border-katen-border bg-white p-5'>
          <button
            type='button'
            onClick={handleLogout}
            className='group flex w-full items-center gap-3 rounded-full border border-transparent px-4 py-3 text-sm font-semibold text-katen-primary transition-all duration-200 hover:border-katen-primary/20 hover:bg-katen-primary/5'
          >
            <LogOut
              size={19}
              className='transition-transform group-hover:-translate-x-0.5'
            />
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className='fixed inset-0 z-[70] bg-katen-navy/40 backdrop-blur-sm xl:hidden'
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-[80] flex w-[86%] max-w-[340px] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out xl:hidden ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className='flex items-center justify-between border-b border-katen-border p-5'>
          <Link
            href='/control'
            onClick={closeMobileMenus}
            className='inline-flex items-center gap-2.5'
          >
            <div className='flex h-10 w-10 items-center justify-center rounded-full bg-katen-gradient text-white shadow-katen-btn'>
              <Zap size={20} strokeWidth={2.5} />
            </div>

            <div>
              <p className='text-[9px] font-bold uppercase tracking-[0.2em] text-katen-body'>
                Content Hub
              </p>

              <p className='font-serif text-sm font-bold text-katen-navy'>
                Registry<span className='text-katen-primary'>.</span>
              </p>
            </div>
          </Link>

          <button
            type='button'
            onClick={() => setIsSidebarOpen(false)}
            className='rounded-full p-2.5 text-katen-navy transition hover:bg-katen-surface'
            aria-label='Close navigation'
          >
            <X size={22} />
          </button>
        </div>

        <nav className='flex-1 space-y-1.5 overflow-y-auto p-5'>
          <p className='mb-4 px-3 text-[10px] font-bold uppercase tracking-[0.25em] text-katen-body'>
            Navigation
          </p>

          {navItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={closeMobileMenus}
                className={`flex items-center gap-3 rounded-full px-4 py-3 text-sm font-semibold transition-all ${
                  active
                    ? 'bg-katen-gradient text-white shadow-katen-btn'
                    : 'text-katen-body hover:bg-katen-surface hover:text-katen-navy'
                }`}
              >
                <Icon size={20} />

                <span>{item.name}</span>

                {active && (
                  <ChevronRight size={17} className='ml-auto opacity-90' />
                )}
              </Link>
            )
          })}
        </nav>

        <div className='border-t border-katen-border bg-white p-5'>
          <button
            type='button'
            onClick={handleLogout}
            className='flex w-full items-center gap-3 rounded-full border border-katen-primary/20 bg-katen-primary/5 px-4 py-3 text-sm font-semibold text-katen-primary transition hover:bg-katen-primary/10'
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile More Overlay */}
      {isMoreOpen && (
        <div
          className='fixed inset-0 z-[65] bg-katen-navy/40 backdrop-blur-sm xl:hidden'
          onClick={() => setIsMoreOpen(false)}
        />
      )}

      {/* Mobile More Bottom Sheet */}
      <div
        className={`fixed inset-x-0 bottom-0 z-[75] rounded-t-[28px] border-t border-katen-border bg-white shadow-[0_-15px_50px_rgba(32,54,86,0.12)] transition-transform duration-300 ease-out xl:hidden ${
          isMoreOpen ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className='flex justify-center pt-3'>
          <div className='h-1.5 w-12 rounded-full bg-katen-border' />
        </div>

        <div className='p-5 pb-7'>
          <div className='mb-5 flex items-center justify-between'>
            <div>
              <h2 className='text-base font-bold text-katen-navy'>More</h2>

              <p className='mt-0.5 text-[11px] text-katen-body'>
                Additional admin sections
              </p>
            </div>

            <button
              type='button'
              onClick={() => setIsMoreOpen(false)}
              className='rounded-full p-2 text-katen-body transition hover:bg-katen-surface hover:text-katen-navy'
            >
              <X size={19} />
            </button>
          </div>

          <div className='grid grid-cols-2 gap-3'>
            {mobileMoreItems.map((item) => {
              const Icon = item.icon
              const active = isActive(item.href)

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMoreOpen(false)}
                  className={`flex items-center gap-3 rounded-2xl border p-4 transition ${
                    active
                      ? 'border-transparent bg-katen-gradient text-white shadow-katen-btn'
                      : 'border-katen-border bg-white text-katen-navy hover:bg-katen-surface'
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-katen-surface text-katen-primary'
                    }`}
                  >
                    <Icon size={18} />
                  </div>

                  <span className='text-xs font-semibold'>{item.name}</span>
                </Link>
              )
            })}
          </div>

          <button
            type='button'
            onClick={handleLogout}
            className='mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-katen-primary/20 bg-katen-primary/5 p-3.5 text-xs font-semibold text-katen-primary transition hover:bg-katen-primary/10'
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className='min-h-screen xl:ml-72'>
        <header
          className={`sticky top-0 z-40 border-b transition-all duration-300 xl:hidden ${
            isScrolled
              ? 'border-katen-border bg-white/95 shadow-katen-card backdrop-blur-xl'
              : 'border-katen-border bg-white'
          }`}
        >
          <div className='flex h-[68px] items-center justify-between px-4'>
            <button
              type='button'
              onClick={() => setIsSidebarOpen(true)}
              className='flex h-11 w-11 items-center justify-center rounded-full text-katen-navy transition hover:bg-katen-surface active:scale-95'
              aria-label='Open navigation'
            >
              <Menu size={23} />
            </button>

            <div className='flex min-w-0 flex-1 items-center justify-center gap-2 px-3'>
              <span className='h-2 w-2 shrink-0 animate-pulse rounded-full bg-katen-primary' />

              <span className='truncate text-xs font-bold uppercase tracking-[0.18em] text-katen-navy'>
                {pathname === '/control'
                  ? 'Dashboard'
                  : navItems.find((item) => isActive(item.href))?.name ||
                    'Admin'}
              </span>
            </div>

            <button
              type='button'
              onClick={() => setIsMoreOpen(true)}
              className='flex h-11 w-11 items-center justify-center rounded-full text-katen-navy transition hover:bg-katen-surface active:scale-95'
              aria-label='More options'
            >
              <MoreHorizontal size={23} />
            </button>
          </div>
        </header>

        <main className='w-full'>
          <div className='mx-auto w-full max-w-[1500px] p-4 pb-28 sm:p-6 sm:pb-28 lg:p-8 lg:pb-10'>
            <div className='animate-in fade-in slide-in-from-bottom-2 duration-500 ease-out'>
              {children}
            </div>
          </div>
        </main>
      </div>

      {/* Mobile Bottom Dock */}
      <nav className='fixed inset-x-3 bottom-3 z-[60] rounded-[24px] border border-katen-border bg-white/95 p-2 shadow-katen-card backdrop-blur-xl xl:hidden'>
        <div className='grid grid-cols-5 gap-1'>
          {mobileDockItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`relative flex min-w-0 flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2.5 transition-all active:scale-95 ${
                  active
                    ? 'bg-katen-gradient text-white shadow-katen-btn'
                    : 'text-katen-body hover:bg-katen-surface hover:text-katen-navy'
                }`}
              >
                <Icon size={19} strokeWidth={active ? 2.5 : 2} />

                <span className='max-w-full truncate text-[9px] font-semibold'>
                  {item.name}
                </span>
              </Link>
            )
          })}

          <button
            type='button'
            onClick={() => setIsMoreOpen(true)}
            className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2.5 transition-all active:scale-95 ${
              isMoreOpen
                ? 'bg-katen-gradient text-white shadow-katen-btn'
                : 'text-katen-body hover:bg-katen-surface hover:text-katen-navy'
            }`}
          >
            <MoreHorizontal size={19} />

            <span className='text-[9px] font-semibold'>More</span>
          </button>
        </div>
      </nav>
    </div>
  )
}
