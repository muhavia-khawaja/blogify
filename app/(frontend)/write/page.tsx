'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  FiArrowLeft,
  FiArrowRight,
  FiChevronDown,
  FiImage,
  FiLock,
  FiSend,
  FiX,
  FiHash,
  FiCheck,
  FiLoader,
  FiFileText,
  FiLayers,
} from 'react-icons/fi'

import {
  createArticle,
  getAllCategories,
  getAllTopics,
  getCurrentUser,
} from '@/utils/actions'

import RichTextEditor from '@/components/RichTextEditor'

interface Category {
  id: string
  title: string
  slug: string
}

interface Topic {
  id: string
  name: string
  slug: string
}

interface CurrentUser {
  id: string
  name: string
  email?: string
  image?: string | null
}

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

export default function WritePage() {
  const [user, setUser] = useState<CurrentUser | null>(null)
  const [categories, setCategories] = useState<Category[]>([])
  const [topics, setTopics] = useState<Topic[]>([])

  const [loading, setLoading] = useState(false)
  const [authChecking, setAuthChecking] = useState(true)
  const [notice, setNotice] = useState<string | null>(null)

  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  const [step, setStep] = useState<1 | 2>(1)

  const [form, setForm] = useState({
    title: '',
    short_desc: '',
    long_desc: '',
    tags: '',
    categoryId: '',
    topicIds: [] as string[],
  })

  useEffect(() => {
    const initPage = async () => {
      try {
        const [currentUser, allCategories, allTopics] = await Promise.all([
          getCurrentUser(),
          getAllCategories(),
          getAllTopics(),
        ])

        if (currentUser) {
          setUser(currentUser)
          setCategories(allCategories || [])
          setTopics(allTopics || [])
        }
      } catch (error) {
        console.error('Failed to initialize write page:', error)
      } finally {
        setAuthChecking(false)
      }
    }

    initPage()
  }, [])

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setNotice(null)
    setImageFile(file)

    const reader = new FileReader()
    reader.onloadend = () => {
      setImagePreview(reader.result as string)
    }
    reader.readAsDataURL(file)
  }

  const removeImage = () => {
    setImageFile(null)
    setImagePreview(null)
  }

  const toggleTopic = (topicId: string) => {
    setForm((previous) => {
      const alreadySelected = previous.topicIds.includes(topicId)
      return {
        ...previous,
        topicIds: alreadySelected
          ? previous.topicIds.filter((id) => id !== topicId)
          : [...previous.topicIds, topicId],
      }
    })
  }

  const continueToEditor = () => {
    if (!form.title.trim()) {
      setNotice('Please add a title before moving to content.')
      return
    }
    if (!form.categoryId) {
      setNotice('Please select a category before moving to content.')
      return
    }
    setNotice(null)
    setStep(2)
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()

    if (!form.title.trim()) {
      setNotice('Please add a title.')
      setStep(1)
      return
    }

    if (!form.categoryId) {
      setNotice('Please select a category.')
      setStep(1)
      return
    }

    if (!form.long_desc.trim()) {
      setNotice('Please write some content before publishing.')
      return
    }

    setNotice(null)
    setLoading(true)

    try {
      const formData = new FormData()
      formData.append('title', form.title.trim())
      formData.append('short_desc', form.short_desc.trim())
      formData.append('long_desc', form.long_desc)
      formData.append('tags', form.tags.trim())
      formData.append('categoryId', form.categoryId)

      form.topicIds.forEach((topicId) => {
        formData.append('topicIds', topicId)
      })

      if (imageFile) {
        formData.append('image', imageFile)
      }

      formData.append('intent', 'submit')
      await createArticle(formData)
    } catch (error) {
      console.error('Article submission failed:', error)
      setLoading(false)
      setNotice('Something went wrong while submitting the article.')
    }
  }

  if (authChecking) {
    return (
      <div className='flex min-h-screen items-center justify-center bg-bgPrimary'>
        <div className='rounded-2xl border border-katen-border bg-white px-8 py-7 text-center shadow-katen-card'>
          <div className='mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-2 border-katen-border border-t-katen-primary' />
          <p className='text-[11px] font-bold uppercase tracking-[0.22em] text-katen-body'>
            Loading editor
          </p>
        </div>
      </div>
    )
  }

  /* ─────────────────────────────────────────────
     AUTH WALL
  ───────────────────────────────────────────── */

  if (!user) {
    return (
      <div className='flex min-h-screen bg-bgPrimary text-katen-navy'>
        <div className='relative hidden flex-col justify-between overflow-hidden bg-katen-gradient p-14 lg:flex lg:w-1/2'>
          <div
            className='absolute inset-0 opacity-10'
            style={{
              backgroundImage:
                'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          <div className='pointer-events-none absolute -bottom-16 -right-10 select-none font-serif text-[20rem] font-bold leading-none text-white/[0.06]'>
            E
          </div>

          <div className='relative z-10'>
            <span className='inline-flex items-center rounded-full bg-white/15 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.3em] text-white backdrop-blur-sm'>
              Education With Hamza
            </span>
          </div>

          <div className='relative z-10 space-y-5'>
            <div className='h-1 w-12 rounded-full bg-white/80' />
            <h2 className='max-w-md font-serif text-4xl font-bold leading-tight text-white'>
              Share what you know.
              <br />
              <span className='font-normal italic text-white/75'>
                Inspire someone else.
              </span>
            </h2>
            <p className='text-xs font-semibold uppercase tracking-[0.25em] text-white/75'>
              Contributor access required
            </p>
          </div>

          <div />
        </div>

        <div className='flex flex-1 items-center justify-center px-6 py-12'>
          <div className='w-full max-w-md rounded-2xl border border-katen-border bg-white p-9 text-center shadow-katen-card'>
            <div className='mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-katen-surface text-katen-primary'>
              <FiLock size={24} />
            </div>

            <span className='mb-2 block text-[10px] font-extrabold uppercase tracking-[0.3em] text-katen-primary'>
              Sign in required
            </span>

            <h2 className='font-serif text-3xl font-bold text-katen-navy'>
              Start writing
            </h2>
            <WaveAccent centered />

            <p className='mt-3 font-serif italic text-katen-body'>
              Sign in to publish articles on Education With Hamza.
            </p>

            <div className='mt-7 space-y-3'>
              <Link
                href='/login'
                className='block w-full rounded-full bg-katen-gradient py-3.5 text-xs font-extrabold uppercase tracking-[0.18em] text-white shadow-katen-btn transition-all duration-200 hover:-translate-y-0.5 hover:bg-katen-gradient-hover active:scale-95'
              >
                Sign in
              </Link>

              <Link
                href='/signup'
                className='block w-full rounded-full border border-katen-border bg-white py-3.5 text-xs font-extrabold uppercase tracking-[0.18em] text-katen-navy transition-colors hover:border-katen-primary/40 hover:bg-katen-surface hover:text-katen-primary'
              >
                Create account
              </Link>

              <Link
                href='/'
                className='flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-katen-body transition-colors hover:text-katen-primary'
              >
                <FiArrowLeft size={13} />
                Return home
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const selectedCategory = categories.find((c) => c.id === form.categoryId)

  return (
    <section className='min-h-screen bg-bgPrimary text-katen-navy'>
      {/* Sticky Studio Bar */}
      <header className='sticky top-16 z-30 border-b border-katen-border bg-white/95 backdrop-blur-md lg:top-0'>
        <div className='mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8'>
          <Link
            href='/latest'
            className='group inline-flex items-center gap-2 rounded-full border border-katen-border bg-white px-3.5 py-1.5 text-xs font-bold text-katen-body transition-colors hover:border-katen-primary/40 hover:text-katen-primary'
          >
            <FiArrowLeft
              size={14}
              className='transition-transform duration-200 group-hover:-translate-x-0.5'
            />
            <span className='hidden sm:inline'>Back to articles</span>
          </Link>

          {/* Step Switcher */}
          <div className='flex items-center gap-2 rounded-full border border-katen-border bg-katen-surface/70 p-1'>
            <button
              type='button'
              onClick={() => setStep(1)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider transition-all ${
                step === 1
                  ? 'bg-katen-gradient text-white shadow-katen-btn'
                  : 'text-katen-body hover:text-katen-navy'
              }`}
            >
              <FiLayers size={12} />
              01 · Details
            </button>

            <button
              type='button'
              onClick={continueToEditor}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider transition-all ${
                step === 2
                  ? 'bg-katen-gradient text-white shadow-katen-btn'
                  : 'text-katen-body hover:text-katen-navy'
              }`}
            >
              <FiFileText size={12} />
              02 · Content
            </button>
          </div>

          {/* Author Chip */}
          <div className='flex min-w-0 items-center gap-2'>
            {user.image ? (
              <div className='relative h-8 w-8 shrink-0 overflow-hidden rounded-full ring-2 ring-katen-surface'>
                <Image
                  src={user.image}
                  alt={user.name}
                  fill
                  className='object-cover object-top'
                  sizes='32px'
                />
              </div>
            ) : (
              <div className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-katen-gradient text-xs font-extrabold text-white shadow-katen-btn'>
                {user.name?.charAt(0).toUpperCase() || 'E'}
              </div>
            )}

            <span className='hidden max-w-[130px] truncate text-xs font-bold text-katen-navy md:block'>
              {user.name}
            </span>
          </div>
        </div>
      </header>

      <form
        onSubmit={handleSubmit}
        className='mx-auto max-w-5xl px-4 pb-24 pt-8 sm:px-6 lg:px-8 lg:pt-10'
      >
        {notice && (
          <div className='mb-6 flex items-center justify-between gap-3 rounded-2xl border border-katen-primary/35 bg-white px-4 py-3 text-sm font-semibold text-katen-primary shadow-katen-card'>
            <span>{notice}</span>
            <button
              type='button'
              onClick={() => setNotice(null)}
              aria-label='Dismiss notice'
              className='rounded-full p-1 transition-colors hover:bg-katen-surface'
            >
              <FiX size={15} />
            </button>
          </div>
        )}

        {/* ───────────────────────── STEP 1 ───────────────────────── */}
        {step === 1 && (
          <div className='space-y-8'>
            <div>
              <span className='inline-flex items-center rounded-full bg-katen-surface px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.22em] text-katen-primary'>
                New article
              </span>

              <h1 className='mt-3 font-serif text-3xl font-bold leading-tight text-katen-navy sm:text-5xl'>
                Compose your{' '}
                <span className='font-normal italic text-katen-body'>
                  article.
                </span>
              </h1>
              <WaveAccent />

              <p className='mt-3 max-w-xl text-sm leading-relaxed text-katen-body'>
                Add your cover, headline, and topics first, then move into the
                rich editor.
              </p>
            </div>

            {/* Cover Image Card */}
            <div className='overflow-hidden rounded-2xl border border-katen-border bg-white p-5 shadow-katen-card sm:p-6'>
              <label className='mb-3 block text-[11px] font-extrabold uppercase tracking-[0.18em] text-katen-navy'>
                Cover image
              </label>

              {imagePreview ? (
                <div className='relative aspect-[21/9] w-full overflow-hidden rounded-xl border border-katen-border bg-katen-surface'>
                  <Image
                    src={imagePreview}
                    alt='Article cover preview'
                    fill
                    className='object-cover object-top'
                  />

                  <button
                    type='button'
                    onClick={removeImage}
                    className='absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-katen-navy/80 text-white backdrop-blur-sm transition-colors hover:bg-katen-primary'
                    aria-label='Remove image'
                  >
                    <FiX size={16} />
                  </button>
                </div>
              ) : (
                <label className='group flex aspect-[21/9] w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-katen-border bg-katen-surface/50 px-4 text-center transition-all hover:border-katen-primary/50 hover:bg-katen-surface'>
                  <div className='mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white text-katen-primary shadow-katen-card transition-transform duration-200 group-hover:scale-105'>
                    <FiImage size={20} />
                  </div>

                  <p className='text-xs font-extrabold uppercase tracking-wider text-katen-navy'>
                    Add cover image
                  </p>
                  <p className='mt-1 text-[11px] text-katen-body'>
                    JPG, PNG, or WEBP · Recommended 21:9 or 16:9
                  </p>

                  <input
                    type='file'
                    className='hidden'
                    accept='image/jpeg,image/png,image/webp'
                    onChange={handleImageChange}
                  />
                </label>
              )}
            </div>

            {/* Title & Summary Card */}
            <div className='space-y-6 rounded-2xl border border-katen-border bg-white p-5 shadow-katen-card sm:p-7'>
              <div>
                <div className='mb-2 flex items-center justify-between'>
                  <label className='text-[11px] font-extrabold uppercase tracking-[0.18em] text-katen-navy'>
                    Title
                  </label>
                  <span className='text-[11px] font-semibold text-katen-body'>
                    {form.title.length}/180
                  </span>
                </div>

                <input
                  type='text'
                  placeholder='Give your article a clear, memorable title...'
                  required
                  maxLength={180}
                  className='w-full rounded-2xl border border-katen-border bg-bgPrimary px-5 py-4 font-serif text-2xl font-bold text-katen-navy outline-none transition-all placeholder:text-katen-body/60 focus:border-katen-primary focus:bg-white focus:ring-4 focus:ring-katen-primary/10 sm:text-3xl'
                  value={form.title}
                  onChange={(event) =>
                    setForm({ ...form, title: event.target.value })
                  }
                />
              </div>

              <div>
                <div className='mb-2 flex items-center justify-between'>
                  <label className='text-[11px] font-extrabold uppercase tracking-[0.18em] text-katen-navy'>
                    Short description
                  </label>
                  <span className='text-[11px] font-semibold text-katen-body'>
                    {form.short_desc.length}/300
                  </span>
                </div>

                <textarea
                  rows={3}
                  maxLength={300}
                  placeholder='Briefly explain what readers will learn...'
                  className='w-full resize-none rounded-2xl border border-katen-border bg-bgPrimary px-5 py-4 font-serif text-base italic text-katen-navy outline-none transition-all placeholder:text-katen-body/60 focus:border-katen-primary focus:bg-white focus:ring-4 focus:ring-katen-primary/10'
                  value={form.short_desc}
                  onChange={(event) =>
                    setForm({ ...form, short_desc: event.target.value })
                  }
                />
              </div>
            </div>

            {/* Category & Tags Card */}
            <div className='grid gap-6 rounded-2xl border border-katen-border bg-white p-5 shadow-katen-card sm:p-7 md:grid-cols-2'>
              <div>
                <label className='mb-2 block text-[11px] font-extrabold uppercase tracking-[0.18em] text-katen-navy'>
                  Category
                </label>

                <div className='relative'>
                  <select
                    required
                    value={form.categoryId}
                    onChange={(event) =>
                      setForm({ ...form, categoryId: event.target.value })
                    }
                    className='w-full appearance-none rounded-full border border-katen-border bg-bgPrimary px-5 py-3.5 pr-11 text-sm font-semibold text-katen-navy outline-none transition-all focus:border-katen-primary focus:bg-white focus:ring-4 focus:ring-katen-primary/10'
                  >
                    <option value=''>Select category</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.title}
                      </option>
                    ))}
                  </select>

                  <FiChevronDown className='pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-katen-body' />
                </div>
              </div>

              <div>
                <label className='mb-2 block text-[11px] font-extrabold uppercase tracking-[0.18em] text-katen-navy'>
                  Tags
                </label>

                <div className='relative'>
                  <FiHash
                    className='pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-katen-primary'
                    size={15}
                  />

                  <input
                    type='text'
                    placeholder='Education, Programming, Study...'
                    className='w-full rounded-full border border-katen-border bg-bgPrimary py-3.5 pl-11 pr-5 text-sm text-katen-navy outline-none transition-all placeholder:text-katen-body/60 focus:border-katen-primary focus:bg-white focus:ring-4 focus:ring-katen-primary/10'
                    value={form.tags}
                    onChange={(event) =>
                      setForm({ ...form, tags: event.target.value })
                    }
                  />
                </div>

                <p className='mt-1.5 pl-2 text-[11px] text-katen-body'>
                  Separate tags with commas
                </p>
              </div>
            </div>

            {/* Topics Card */}
            <div className='rounded-2xl border border-katen-border bg-white p-5 shadow-katen-card sm:p-7'>
              <div className='mb-4 flex items-center justify-between'>
                <div>
                  <label className='text-[11px] font-extrabold uppercase tracking-[0.18em] text-katen-navy'>
                    Topics
                  </label>
                  <p className='mt-1 text-xs text-katen-body'>
                    Help readers discover your article in personalized feeds.
                  </p>
                </div>

                <span className='rounded-full bg-katen-surface px-3 py-1 text-xs font-bold text-katen-primary'>
                  {form.topicIds.length} selected
                </span>
              </div>

              {topics.length === 0 ? (
                <div className='rounded-xl border border-dashed border-katen-border bg-katen-surface/40 p-6 text-center'>
                  <p className='text-xs text-katen-body'>
                    No topics are available yet.
                  </p>
                </div>
              ) : (
                <div className='flex flex-wrap gap-2'>
                  {topics.map((topic) => {
                    const selected = form.topicIds.includes(topic.id)

                    return (
                      <button
                        key={topic.id}
                        type='button'
                        onClick={() => toggleTopic(topic.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition-all duration-200 active:scale-95 ${
                          selected
                            ? 'border-transparent bg-katen-gradient text-white shadow-katen-btn'
                            : 'border-katen-border bg-white text-katen-navy hover:border-katen-primary/40 hover:bg-katen-surface hover:text-katen-primary'
                        }`}
                      >
                        {selected && <FiCheck size={13} />}
                        {topic.name}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Continue */}
            <div className='flex justify-end pt-2'>
              <button
                type='button'
                onClick={continueToEditor}
                className='group inline-flex items-center gap-2.5 rounded-full bg-katen-gradient px-8 py-3.5 text-xs font-extrabold uppercase tracking-[0.18em] text-white shadow-katen-btn transition-all duration-200 hover:-translate-y-0.5 hover:bg-katen-gradient-hover active:scale-95'
              >
                <span>Continue to content</span>
                <FiArrowRight
                  size={14}
                  className='transition-transform duration-200 group-hover:translate-x-0.5'
                />
              </button>
            </div>
          </div>
        )}

        {/* ───────────────────────── STEP 2 ───────────────────────── */}
        {step === 2 && (
          <div className='space-y-7'>
            {/* Article Summary Banner */}
            <div className='overflow-hidden rounded-2xl border border-katen-border bg-white shadow-katen-card'>
              <div className='h-1.5 w-full bg-katen-gradient' />
              <div className='p-6 sm:p-7'>
                <div className='flex flex-wrap items-center gap-2'>
                  <span className='rounded-full bg-katen-surface px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-katen-primary'>
                    Writing article
                  </span>
                  {selectedCategory && (
                    <span className='rounded-full bg-katen-gradient px-3 py-1 text-[10px] font-bold text-white'>
                      {selectedCategory.title}
                    </span>
                  )}
                </div>

                <h2 className='mt-3 font-serif text-2xl font-bold text-katen-navy sm:text-3xl'>
                  {form.title || 'Untitled article'}
                </h2>

                {form.short_desc && (
                  <p className='mt-2 max-w-2xl text-sm leading-relaxed text-katen-body'>
                    {form.short_desc}
                  </p>
                )}

                {form.topicIds.length > 0 && (
                  <div className='mt-4 flex flex-wrap gap-2'>
                    {form.topicIds.map((topicId) => {
                      const topic = topics.find((item) => item.id === topicId)
                      if (!topic) return null

                      return (
                        <span
                          key={topic.id}
                          className='rounded-full border border-katen-border bg-katen-surface px-3 py-1 text-[11px] font-bold text-katen-primary'
                        >
                          #{topic.name}
                        </span>
                      )
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Editor Card */}
            <div className='rounded-2xl border border-katen-border bg-white p-5 shadow-katen-card sm:p-7'>
              <label className='mb-3 block text-[11px] font-extrabold uppercase tracking-[0.18em] text-katen-navy'>
                Article content
              </label>

              <RichTextEditor
                value={form.long_desc}
                onChange={(content) => setForm({ ...form, long_desc: content })}
              />
            </div>

            {/* Actions */}
            <div className='flex flex-col-reverse gap-4 border-t border-katen-border pt-6 sm:flex-row sm:items-center sm:justify-between'>
              <button
                type='button'
                onClick={() => setStep(1)}
                className='inline-flex items-center justify-center gap-2 rounded-full border border-katen-border bg-white px-5 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-katen-navy transition-colors hover:border-katen-primary/40 hover:bg-katen-surface hover:text-katen-primary'
              >
                <FiArrowLeft size={14} />
                Back to details
              </button>

              <button
                type='submit'
                disabled={loading}
                className='inline-flex items-center justify-center gap-2.5 rounded-full bg-katen-gradient px-8 py-3.5 text-xs font-extrabold uppercase tracking-[0.18em] text-white shadow-katen-btn transition-all duration-200 hover:-translate-y-0.5 hover:bg-katen-gradient-hover active:scale-95 disabled:cursor-not-allowed disabled:opacity-60'
              >
                {loading ? (
                  <>
                    <FiLoader size={15} className='animate-spin' />
                    Publishing...
                  </>
                ) : (
                  <>
                    <span>Publish article</span>
                    <FiSend size={14} />
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </form>
    </section>
  )
}
