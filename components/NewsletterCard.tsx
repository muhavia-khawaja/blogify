'use client'

import React, { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import { saveSubscriptionAction } from '@/utils/actions'

type SubscriptionActionState = {
  success: boolean | null
  message: string
}

const initialState: SubscriptionActionState = {
  success: null,
  message: '',
}

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <button
      type='submit'
      disabled={pending}
      className='w-full rounded-full bg-katen-gradient py-2.5 text-sm font-semibold text-white shadow-katen-btn transition-all duration-200 hover:-translate-y-0.5 hover:bg-katen-gradient-hover active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60'
    >
      {pending ? 'Signing Up...' : 'Sign Up'}
    </button>
  )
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
  const [state, formAction] = useActionState(
    saveSubscriptionAction as unknown as (
      prevState: SubscriptionActionState,
      formData: FormData,
    ) => Promise<SubscriptionActionState>,
    initialState,
  )

  return (
    <div className='rounded-2xl border border-katen-border bg-white p-6 text-center shadow-katen-card'>
      <h2 className='text-lg font-extrabold text-katen-navy'>Newsletter</h2>
      <div className='mt-1.5 flex justify-center'>
        <WaveAccent />
      </div>
      <p className='mt-3 text-sm text-katen-body'>
        Get fresh study guides and articles straight to your inbox.
      </p>

      <form
        key={state.success ? 'subscribed' : 'idle'}
        action={formAction}
        className='mt-4 space-y-3'
      >
        <input
          type='email'
          name='email'
          required
          autoComplete='email'
          placeholder='Email address...'
          className='w-full rounded-full border border-katen-border px-4 py-2.5 text-sm text-katen-navy placeholder:text-katen-body transition-colors focus:border-katen-primary focus:outline-none focus:ring-4 focus:ring-katen-primary/10'
        />
        <SubmitButton />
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
