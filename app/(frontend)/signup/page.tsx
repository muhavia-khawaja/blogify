'use client'

import Link from 'next/link'
import { useState } from 'react'
import { registerUser } from '@/utils/actions'
import { useRouter } from 'next/navigation'
import { ArrowLeft, GraduationCap } from 'lucide-react'

export default function SignUpPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')

    const formData = new FormData(e.currentTarget)
    const password = formData.get('password')
    const confirmPassword = formData.get('confirmPassword')

    if (password !== confirmPassword) {
      return setError('Secrets do not match.')
    }

    setLoading(true)

    try {
      const result = await registerUser(formData)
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
    <div className='relative flex min-h-[100dvh] flex-col justify-between bg-bgPrimary px-4 py-7 text-katen-navy antialiased sm:px-6'>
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
          href='/login'
          className='text-xs font-semibold text-katen-body transition-colors hover:text-katen-primary'
        >
          Log in
        </Link>
      </header>

      {/* Centered Vercel-style sign-up card */}
      <main className='mx-auto my-auto w-full max-w-[400px] py-6'>
        <div className='mb-6 flex flex-col items-center text-center'>
          <div className='flex h-11 w-11 items-center justify-center rounded-full bg-katen-gradient text-white shadow-katen-btn'>
            <GraduationCap className='h-5 w-5' strokeWidth={2.2} />
          </div>

          <h1 className='mt-4 text-2xl font-bold tracking-tight text-katen-navy'>
            Create your account
          </h1>
          <p className='mt-1.5 text-sm text-katen-body'>
            Join Education With Hamza to write and save articles.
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
                htmlFor='name'
                className='mb-1.5 block text-xs font-semibold text-katen-navy'
              >
                Full name
              </label>
              <input
                id='name'
                type='text'
                name='name'
                required
                autoComplete='name'
                placeholder='John Doe'
                className='h-10 w-full rounded-lg border border-katen-border bg-white px-3.5 text-sm text-katen-navy outline-none transition-all placeholder:text-katen-body/60 focus:border-katen-primary focus:ring-4 focus:ring-katen-primary/10'
              />
            </div>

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

            <div className='grid gap-3.5 sm:grid-cols-2'>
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
                  autoComplete='new-password'
                  placeholder='••••••••'
                  className='h-10 w-full rounded-lg border border-katen-border bg-white px-3.5 text-sm text-katen-navy outline-none transition-all placeholder:text-katen-body/60 focus:border-katen-primary focus:ring-4 focus:ring-katen-primary/10'
                />
              </div>

              <div>
                <label
                  htmlFor='confirmPassword'
                  className='mb-1.5 block text-xs font-semibold text-katen-navy'
                >
                  Confirm
                </label>
                <input
                  id='confirmPassword'
                  type='password'
                  name='confirmPassword'
                  required
                  autoComplete='new-password'
                  placeholder='••••••••'
                  className='h-10 w-full rounded-lg border border-katen-border bg-white px-3.5 text-sm text-katen-navy outline-none transition-all placeholder:text-katen-body/60 focus:border-katen-primary focus:ring-4 focus:ring-katen-primary/10'
                />
              </div>
            </div>

            <button
              type='submit'
              disabled={loading}
              className='mt-2 flex h-10 w-full items-center justify-center rounded-lg bg-katen-gradient text-sm font-semibold text-white shadow-katen-btn transition-all duration-200 hover:bg-katen-gradient-hover active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60'
            >
              {loading ? 'Creating account...' : 'Continue'}
            </button>
          </form>
        </div>

        <p className='mt-5 text-center text-xs text-katen-body'>
          Already have an account?{' '}
          <Link
            href='/login'
            className='font-semibold text-katen-primary underline-offset-4 hover:underline'
          >
            Log in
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
