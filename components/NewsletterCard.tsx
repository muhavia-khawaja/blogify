'use client'

import React, { useState, useTransition } from 'react'
import {
  saveSubscriptionAction,
  type SubscriptionActionState,
} from '@/utils/actions'

const initialState: SubscriptionActionState = {
  success: null,
  message: '',
}

function WaveAccent() {
  return (
    <svg
      width='44'
      height='8'
      viewBox='0 0 44 8'
      fill='none'
      aria-hidden='true'
      className='text-katen-primary'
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

export default function NewsletterCard() {
  const [state, setState] = useState<SubscriptionActionState>(initialState)
  const [email, setEmail] = useState('')
  const [isPending, startTransition] = useTransition()

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    startTransition(async () => {
      try {
        const result = await saveSubscriptionAction(state, formData)
        setState(result)
        if (result.success) {
          setEmail('')
        }
      } catch {
        setState({
          success: false,
          message: 'Something went wrong. Please try again later.',
        })
      }
    })
  }

  return (
    <div className='rounded-2xl border border-katen-border bg-white p-6 text-center shadow-katen-card'>
      <h2 className='text-lg font-extrabold text-katen-navy'>Newsletter</h2>
      <div className='mt-1.5 flex justify-center'>
        <WaveAccent />
      </div>
      <p className='mt-3 text-sm text-katen-body'>
        Get fresh study guides and articles straight to your inbox.
      </p>

      <form onSubmit={handleSubmit} className='mt-4 space-y-3'>
        <input
          type='email'
          name='email'
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete='email'
          placeholder='Email address...'
          className='w-full rounded-full border border-katen-border px-4 py-2.5 text-sm text-katen-navy placeholder:text-katen-body transition-colors focus:border-katen-primary focus:outline-none focus:ring-4 focus:ring-katen-primary/10'
        />
        <button
          type='submit'
          disabled={isPending}
          className='w-full rounded-full bg-katen-gradient py-2.5 text-sm font-semibold text-white shadow-katen-btn transition-all duration-200 hover:-translate-y-0.5 hover:bg-katen-gradient-hover active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60'
        >
          {isPending ? 'Signing Up...' : 'Sign Up'}
        </button>
      </form>

      {state.message ? (
        <p
          role='status'
          aria-live='polite'
          className={`mt-3 text-xs font-semibold ${
            state.success ? 'text-katen-primary' : 'text-red-600'
          }`}
        >
          {state.message}
        </p>
      ) : null}
    </div>
  )
}