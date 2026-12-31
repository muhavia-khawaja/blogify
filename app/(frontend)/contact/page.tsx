'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  Sparkles,
} from 'lucide-react'
import { sendMessage } from '@/utils/actions'
import { getAbsoluteUrl, SITE_NAME } from '@/utils/seo'
import JsonLd from '@/components/JsonLd'

const CONTACT_EMAIL = 'educationwithhamza@gmail.com'

function WaveAccent({ centered = false }: { centered?: boolean }) {
  return (
    <svg
      width='44'
      height='8'
      viewBox='0 0 44 8'
      fill='none'
      aria-hidden='true'
      className={`mt-2 text-katen-primary ${centered ? 'mx-auto' : ''}`}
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

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    topic: 'General Inquiry',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const handleChange = (key: keyof typeof formState, value: string) => {
    setFormState((prev) => ({ ...prev, [key]: value }))
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const formData = new FormData()
    formData.append('name', formState.name.trim())
    formData.append('email', formState.email.trim())
    formData.append('topic', formState.topic)
    formData.append(
      'message',
      `[${formState.topic}] ${formState.message.trim()}`,
    )

    try {
      await sendMessage(formData)
      setSubmitted(true)
      setFormState({
        name: '',
        email: '',
        topic: 'General Inquiry',
        message: '',
      })
    } catch (err) {
      console.error('Transmission error:', err)
      setError('Could not send your message. Please try again in a moment.')
    } finally {
      setLoading(false)
    }
  }

  const contactJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Education With Hamza',
    url: getAbsoluteUrl('/contact'),
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: getAbsoluteUrl('/'),
      logo: getAbsoluteUrl('/images/logo.png'),
    },
  }

  return (
    <>
      <JsonLd data={contactJsonLd} />

      <section className='min-h-screen bg-bgPrimary text-katen-navy antialiased'>
        {/* Editorial Hero Strip */}
        <div className='border-b border-katen-border bg-white'>
          <div className='mx-auto max-w-[1180px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16'>
            <div className='flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between'>
              <div className='max-w-2xl'>
                <span className='inline-flex items-center gap-2 rounded-full bg-katen-surface px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.22em] text-katen-primary'>
                  <Sparkles className='h-3.5 w-3.5' />
                  Contact Studio
                </span>

                <h1 className='mt-4 text-4xl font-extrabold tracking-tight text-katen-navy sm:text-5xl'>
                  Let&apos;s start a{' '}
                  <span className='bg-katen-gradient bg-clip-text text-transparent'>
                    conversation.
                  </span>
                </h1>
                <WaveAccent />

                <p className='mt-4 text-base leading-relaxed text-katen-body sm:text-lg'>
                  Questions about study guides, contributor access,
                  partnerships, or platform feedback. Send a note directly and
                  we&apos;ll get back to you.
                </p>
              </div>

              <div className='flex flex-wrap items-center gap-3'>
                <button
                  type='button'
                  onClick={handleCopyEmail}
                  className='inline-flex items-center gap-2 rounded-full border border-katen-border bg-bgPrimary px-4 py-2.5 text-xs font-bold text-katen-navy transition-all hover:border-katen-primary/40 hover:bg-katen-surface hover:text-katen-primary'
                >
                  {copied ? (
                    <>
                      <Check className='h-3.5 w-3.5 text-katen-primary' />
                      Email copied
                    </>
                  ) : (
                    <>
                      <Copy className='h-3.5 w-3.5 text-katen-primary' />
                      {CONTACT_EMAIL}
                    </>
                  )}
                </button>

                <Link
                  href='/latest'
                  className='group inline-flex items-center gap-1.5 rounded-full bg-katen-surface px-4 py-2.5 text-xs font-bold text-katen-primary transition-colors hover:bg-katen-primary hover:text-white'
                >
                  Browse articles
                  <ArrowUpRight className='h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Main Bento Grid */}
        <div className='mx-auto max-w-[1180px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14'>
          <div className='grid gap-8 lg:grid-cols-12 lg:items-start'>
            {/* Left Info Stack */}
            <aside className='space-y-4 lg:col-span-5'>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className='group block rounded-2xl border border-katen-border bg-white p-5 shadow-katen-card transition-all duration-200 hover:-translate-y-0.5 hover:border-katen-primary/40'
              >
                <div className='flex items-start justify-between gap-4'>
                  <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-katen-surface text-katen-primary transition-colors group-hover:bg-katen-gradient group-hover:text-white'>
                    <Mail className='h-5 w-5' />
                  </div>
                  <ArrowUpRight className='h-4 w-4 text-katen-body transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-katen-primary' />
                </div>
                <p className='mt-4 text-[10px] font-extrabold uppercase tracking-[0.2em] text-katen-primary'>
                  Direct Email
                </p>
                <p className='mt-1 truncate text-sm font-bold text-katen-navy'>
                  {CONTACT_EMAIL}
                </p>
                <p className='mt-1 text-xs text-katen-body'>
                  Best for editorial pitches, corrections, and support.
                </p>
              </a>

              <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-1'>
                <div className='rounded-2xl border border-katen-border bg-white p-5 shadow-katen-card'>
                  <div className='flex items-center gap-3'>
                    <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-katen-surface text-katen-primary'>
                      <Clock className='h-4 w-4' />
                    </div>
                    <div>
                      <p className='text-[10px] font-extrabold uppercase tracking-[0.2em] text-katen-primary'>
                        Response Time
                      </p>
                      <p className='text-sm font-bold text-katen-navy'>
                        Within 24–48 hours
                      </p>
                    </div>
                  </div>
                </div>

                <div className='rounded-2xl border border-katen-border bg-white p-5 shadow-katen-card'>
                  <div className='flex items-center gap-3'>
                    <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-katen-surface text-katen-primary'>
                      <MapPin className='h-4 w-4' />
                    </div>
                    <div>
                      <p className='text-[10px] font-extrabold uppercase tracking-[0.2em] text-katen-primary'>
                        Region
                      </p>
                      <p className='text-sm font-bold text-katen-navy'>
                        Pakistan · Remote First
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className='overflow-hidden rounded-2xl border border-katen-border bg-white shadow-katen-card'>
                <div className='h-1.5 w-full bg-katen-gradient' />
                <div className='p-5'>
                  <div className='flex items-center gap-2 text-xs font-extrabold text-katen-navy'>
                    <MessageSquare className='h-4 w-4 text-katen-primary' />
                    Want to publish directly?
                  </div>
                  <p className='mt-1.5 text-xs leading-relaxed text-katen-body'>
                    Signed-in contributors can draft and submit guides straight
                    from the studio.
                  </p>
                  <Link
                    href='/write'
                    className='mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-katen-primary hover:underline'
                  >
                    Open writer studio
                    <ArrowRight className='h-3.5 w-3.5' />
                  </Link>
                </div>
              </div>
            </aside>

            {/* Right Form Card */}
            <div className='overflow-hidden rounded-3xl border border-katen-border bg-white shadow-katen-card lg:col-span-7'>
              <div className='h-1.5 w-full bg-katen-gradient' />

              <div className='p-6 sm:p-9 lg:p-10'>
                {submitted ? (
                  <div className='py-10 text-center'>
                    <div className='mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-katen-gradient text-white shadow-katen-btn'>
                      <Check className='h-8 w-8' strokeWidth={2.5} />
                    </div>
                    <h2 className='mt-5 text-2xl font-extrabold text-katen-navy'>
                      Message sent
                    </h2>
                    <WaveAccent centered />
                    <p className='mx-auto mt-3 max-w-md text-sm leading-relaxed text-katen-body'>
                      Thanks for reaching out. Your note has been recorded and
                      our team will follow up soon.
                    </p>
                    <button
                      type='button'
                      onClick={() => setSubmitted(false)}
                      className='mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-katen-gradient px-7 py-3 text-xs font-extrabold uppercase tracking-[0.18em] text-white shadow-katen-btn transition-all hover:-translate-y-0.5 hover:bg-katen-gradient-hover active:scale-95'
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className='space-y-5'>
                    <div className='flex flex-col gap-3 border-b border-katen-border pb-5 sm:flex-row sm:items-center sm:justify-between'>
                      <div>
                        <h2 className='text-xl font-extrabold text-katen-navy'>
                          Send a message
                        </h2>
                        <p className='mt-0.5 text-xs text-katen-body'>
                          All fields marked with * are required.
                        </p>
                      </div>

                      {/* Topic Pills */}
                      <div className='flex flex-wrap gap-1.5'>
                        {['General Inquiry', 'Collaboration', 'Feedback'].map(
                          (topic) => {
                            const active = formState.topic === topic
                            return (
                              <button
                                key={topic}
                                type='button'
                                onClick={() => handleChange('topic', topic)}
                                className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                                  active
                                    ? 'bg-katen-gradient text-white shadow-katen-btn'
                                    : 'bg-katen-surface text-katen-body hover:text-katen-navy'
                                }`}
                              >
                                {topic}
                              </button>
                            )
                          },
                        )}
                      </div>
                    </div>

                    {error && (
                      <div className='rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700'>
                        {error}
                      </div>
                    )}

                    <div className='grid gap-4 sm:grid-cols-2'>
                      <div>
                        <label
                          htmlFor='contact-name'
                          className='mb-1.5 block text-xs font-bold text-katen-navy'
                        >
                          Full name *
                        </label>
                        <input
                          id='contact-name'
                          value={formState.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          required
                          placeholder='Your name'
                          className='h-11 w-full rounded-xl border border-katen-border bg-bgPrimary px-4 text-sm text-katen-navy outline-none transition-all placeholder:text-katen-body/60 focus:border-katen-primary focus:bg-white focus:ring-4 focus:ring-katen-primary/10'
                        />
                      </div>

                      <div>
                        <label
                          htmlFor='contact-email'
                          className='mb-1.5 block text-xs font-bold text-katen-navy'
                        >
                          Email address *
                        </label>
                        <input
                          id='contact-email'
                          type='email'
                          value={formState.email}
                          onChange={(e) =>
                            handleChange('email', e.target.value)
                          }
                          required
                          placeholder='you@example.com'
                          className='h-11 w-full rounded-xl border border-katen-border bg-bgPrimary px-4 text-sm text-katen-navy outline-none transition-all placeholder:text-katen-body/60 focus:border-katen-primary focus:bg-white focus:ring-4 focus:ring-katen-primary/10'
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor='contact-message'
                        className='mb-1.5 block text-xs font-bold text-katen-navy'
                      >
                        Message *
                      </label>
                      <textarea
                        id='contact-message'
                        value={formState.message}
                        onChange={(e) =>
                          handleChange('message', e.target.value)
                        }
                        required
                        rows={5}
                        placeholder='Tell us what you need help with...'
                        className='w-full resize-none rounded-xl border border-katen-border bg-bgPrimary p-4 text-sm text-katen-navy outline-none transition-all placeholder:text-katen-body/60 focus:border-katen-primary focus:bg-white focus:ring-4 focus:ring-katen-primary/10'
                      />
                    </div>

                    <button
                      type='submit'
                      disabled={loading}
                      className='group flex h-12 w-full items-center justify-center gap-2 rounded-full bg-katen-gradient px-6 text-xs font-extrabold uppercase tracking-[0.18em] text-white shadow-katen-btn transition-all duration-200 hover:-translate-y-0.5 hover:bg-katen-gradient-hover active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60'
                    >
                      {loading ? (
                        'Sending...'
                      ) : (
                        <>
                          <span>Send message</span>
                          <Send className='h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
