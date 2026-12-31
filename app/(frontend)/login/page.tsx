'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, GraduationCap } from 'lucide-react'
import { loginUser } from '@/utils/actions'

export default function LoginPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const formData = new FormData(e.currentTarget)
      const result = await loginUser(formData)

      if (result?.error) {
        setError(result.error)
        setLoading(false)
      } else {
        router.push('/profile')
        router.refresh()
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'An unexpected error occurred',
      )
      setLoading(false)
    }
  }

  return (
    <div className='relative flex h-[100dvh] flex-col justify-between overflow-hidden bg-bgPrimary px-4 py-5 text-katen-navy antialiased sm:px-6'>
      {/* Subtle top-edge Katen accent */}
      <div className='pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-katen-primary/40 to-transparent' />

      {/* Top bar */}
      <header className='mx-auto flex w-full max-w-5xl shrink-0 items-center justify-between'>
        <Link
          href='/'
          className='group inline-flex items-center gap-2 text-xs font-semibold text-katen-body transition-colors hover:text-katen-primary'
        >
          <ArrowLeft className='h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5' />
          Back to home
        </Link>

        <Link
          href='/signup'
          className='text-xs font-semibold text-katen-body transition-colors hover:text-katen-primary'
        >
          Sign up
        </Link>
      </header>

      {/* Centered Vercel-style auth card */}
      <main className='mx-auto my-auto w-full max-w-[400px] py-4'>
        <div className='mb-6 flex flex-col items-center text-center'>
          <div className='flex h-11 w-11 items-center justify-center rounded-full bg-katen-gradient text-white shadow-katen-btn'>
            <GraduationCap className='h-5 w-5' strokeWidth={2.2} />
          </div>

          <h1 className='mt-4 text-2xl font-bold tracking-tight text-katen-navy'>
            Log in to Education With Hamza
          </h1>
          <p className='mt-1.5 text-sm text-katen-body'>
            Enter your credentials to access your profile and articles.
          </p>
        </div>

        <div className='rounded-2xl border border-katen-border bg-white p-6 shadow-katen-card sm:p-7'>
          {error && (
            <div className='mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700'>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className='space-y-4'>
            <div>
              <label
                htmlFor='email'
                className='mb-1.5 block text-xs font-semibold text-katen-navy'
              >
                Email
              </label>
              <input
                id='email'
                type='email'
                name='email'
                required
                autoComplete='email'
                placeholder='you@example.com'
                className='h-10 w-full rounded-lg border border-katen-border bg-white px-3.5 text-sm text-katen-navy outline-none transition-all placeholder:text-katen-body/60 focus:border-katen-primary focus:ring-4 focus:ring-katen-primary/10'
              />
            </div>

            <div>
              <label
                htmlFor='password'
                className='mb-1.5 block text-xs font-semibold text-katen-navy'
              >
                Password
              </label>
              <input
                id='password'
                type='password'
                name='password'
                required
                autoComplete='current-password'
                placeholder='Enter your password'
                className='h-10 w-full rounded-lg border border-katen-border bg-white px-3.5 text-sm text-katen-navy outline-none transition-all placeholder:text-katen-body/60 focus:border-katen-primary focus:ring-4 focus:ring-katen-primary/10'
              />
            </div>

            <button
              type='submit'
              disabled={loading}
              className='mt-2 flex h-10 w-full items-center justify-center rounded-lg bg-katen-gradient text-sm font-semibold text-white shadow-katen-btn transition-all duration-200 hover:bg-katen-gradient-hover active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60'
            >
              {loading ? 'Signing in...' : 'Continue'}
            </button>
          </form>
        </div>

        <p className='mt-5 text-center text-xs text-katen-body'>
          Don&apos;t have an account?{' '}
          <Link
            href='/signup'
            className='font-semibold text-katen-primary underline-offset-4 hover:underline'
          >
            Create one
          </Link>
        </p>
      </main>

      {/* Minimal footer */}
      <footer className='mx-auto flex w-full max-w-5xl shrink-0 items-center justify-center text-[11px] text-katen-body'>
        <span>Education With Hamza</span>
      </footer>
    </div>
  )
}
