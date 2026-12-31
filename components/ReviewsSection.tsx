'use client'

import { FormEvent, useMemo, useState } from 'react'
import {
  CheckCircle2,
  Clock3,
  Mail,
  MessageCircle,
  Reply,
  Send,
  Star,
  User,
  X,
} from 'lucide-react'

type Review = {
  id: string
  content: string
  name: string
  email: string
  rating: number | null
  createdAt: string | Date
  articleId?: string | null
  parentId?: string | null
  replies?: Review[]
}

type ReviewsSectionProps = {
  reviews: Review[]
  articleId: string
  createReview: (data: {
    articleId: string
    content: string
    name: string
    email: string
    rating: number | null
    parentId: string | null
  }) => Promise<{
    success: boolean
    message?: string
    review?: Review
  }>
}

type ReviewItemProps = {
  review: Review
  depth?: number
  replyingTo: string | null
  replyName: string
  replyEmail: string
  replyContent: string
  submitting: boolean
  onReplyNameChange: (value: string) => void
  onReplyEmailChange: (value: string) => void
  onReplyContentChange: (value: string) => void
  onStartReply: (reviewId: string) => void
  onCancelReply: () => void
  onSubmitReply: (event: FormEvent<HTMLFormElement>, parentId: string) => void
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

function getInitial(name: string) {
  return name?.trim()?.charAt(0)?.toUpperCase() || '?'
}

function formatDate(date: string | Date) {
  const parsed = new Date(date)
  if (Number.isNaN(parsed.getTime())) return 'Recent'
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function buildTree(reviews: Review[]) {
  const map = new Map<string, Review>()
  const roots: Review[] = []

  reviews.forEach((review) => {
    map.set(review.id, {
      ...review,
      replies: [],
    })
  })

  reviews.forEach((review) => {
    const current = map.get(review.id)!

    if (!review.parentId) {
      roots.push(current)
      return
    }

    const parent = map.get(review.parentId)

    if (parent) {
      if (!parent.replies) {
        parent.replies = []
      }
      parent.replies.push(current)
    } else {
      roots.push(current)
    }
  })

  return roots
}

function RatingStars({
  rating,
  size = 'sm',
}: {
  rating: number
  size?: 'sm' | 'md'
}) {
  return (
    <div className='flex items-center gap-0.5'>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5'} transition-transform duration-200 ${
            star <= rating
              ? 'fill-katen-primary text-katen-primary'
              : 'text-katen-border'
          }`}
        />
      ))}
    </div>
  )
}

function ReviewItem({
  review,
  depth = 0,
  replyingTo,
  replyName,
  replyEmail,
  replyContent,
  submitting,
  onReplyNameChange,
  onReplyEmailChange,
  onReplyContentChange,
  onStartReply,
  onCancelReply,
  onSubmitReply,
}: ReviewItemProps) {
  const isReplying = replyingTo === review.id
  const hasRating = review.rating !== null && review.rating !== undefined

  return (
    <article className='relative'>
      <div
        className={`group relative overflow-hidden rounded-2xl border border-katen-border bg-white shadow-katen-card transition-all duration-300 hover:-translate-y-0.5 hover:border-katen-primary/35 hover:shadow-xl ${
          depth > 0 ? 'mt-3' : ''
        }`}
      >
        <div
          className={`absolute left-0 top-0 h-full w-1 transition-all duration-300 group-hover:w-1.5 ${
            depth === 0 ? 'bg-katen-gradient' : 'bg-katen-secondary/70'
          }`}
        />

        <div className='p-5 sm:p-6'>
          <div className='flex flex-wrap items-start justify-between gap-4'>
            <div className='flex min-w-0 items-center gap-3'>
              <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-katen-gradient text-sm font-extrabold text-white shadow-katen-btn transition-transform duration-300 group-hover:scale-105'>
                {getInitial(review.name)}
              </div>

              <div className='min-w-0'>
                <div className='flex flex-wrap items-center gap-2'>
                  <h3 className='truncate text-sm font-extrabold text-katen-navy sm:text-[15px]'>
                    {review.name}
                  </h3>

                  <span className='inline-flex items-center gap-1 rounded-full bg-katen-surface px-2.5 py-0.5 text-[10px] font-semibold text-katen-primary'>
                    <CheckCircle2 className='h-3 w-3' />
                    Reader
                  </span>
                </div>

                <div className='mt-1 flex items-center gap-1.5 text-[11px] text-katen-body'>
                  <Clock3 className='h-3 w-3' />
                  {formatDate(review.createdAt)}
                </div>
              </div>
            </div>

            {hasRating && (
              <div className='flex shrink-0 items-center gap-1.5 rounded-full border border-katen-border bg-katen-surface px-3 py-1.5'>
                <RatingStars rating={review.rating!} />
                <span className='text-xs font-extrabold text-katen-navy'>
                  {review.rating}.0
                </span>
              </div>
            )}
          </div>

          <div className='mt-4'>
            <div className='relative rounded-xl border border-katen-border/70 bg-katen-surface/60 px-4 py-4'>
              <p className='text-sm leading-relaxed text-katen-navy/90'>
                {review.content}
              </p>
            </div>
          </div>

          <div className='mt-4 flex items-center'>
            <button
              type='button'
              onClick={() =>
                isReplying ? onCancelReply() : onStartReply(review.id)
              }
              className='group/btn inline-flex items-center gap-2 rounded-full border border-katen-border bg-white px-3.5 py-1.5 text-xs font-bold text-katen-navy transition-all duration-200 hover:border-katen-primary/40 hover:bg-katen-surface hover:text-katen-primary active:scale-95'
            >
              {isReplying ? (
                <>
                  <X className='h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:rotate-90' />
                  Cancel
                </>
              ) : (
                <>
                  <Reply className='h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:-translate-x-0.5' />
                  Reply
                </>
              )}
            </button>
          </div>

          {isReplying && (
            <form
              onSubmit={(event) => onSubmitReply(event, review.id)}
              className='mt-4 overflow-hidden rounded-2xl border border-katen-border bg-katen-surface/70 transition-all duration-300'
            >
              <div className='border-b border-katen-border bg-white px-4 py-3.5 sm:px-5'>
                <div className='flex items-center gap-2.5'>
                  <div className='flex h-8 w-8 items-center justify-center rounded-full bg-katen-gradient text-white shadow-katen-btn'>
                    <Reply className='h-4 w-4' />
                  </div>
                  <div>
                    <p className='text-sm font-extrabold text-katen-navy'>
                      Reply to {review.name}
                    </p>
                    <p className='text-[11px] text-katen-body'>
                      Join the conversation
                    </p>
                  </div>
                </div>
              </div>

              <div className='p-4 sm:p-5'>
                <div className='grid gap-3 sm:grid-cols-2'>
                  <div className='relative'>
                    <User className='pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-katen-body' />
                    <input
                      type='text'
                      value={replyName}
                      onChange={(event) =>
                        onReplyNameChange(event.target.value)
                      }
                      placeholder='Your name'
                      autoComplete='name'
                      className='w-full rounded-full border border-katen-border bg-white py-2.5 pl-10 pr-4 text-sm text-katen-navy outline-none transition-all duration-200 placeholder:text-katen-body focus:border-katen-primary focus:ring-4 focus:ring-katen-primary/10'
                      required
                    />
                  </div>

                  <div className='relative'>
                    <Mail className='pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-katen-body' />
                    <input
                      type='email'
                      value={replyEmail}
                      onChange={(event) =>
                        onReplyEmailChange(event.target.value)
                      }
                      placeholder='Your email'
                      autoComplete='email'
                      className='w-full rounded-full border border-katen-border bg-white py-2.5 pl-10 pr-4 text-sm text-katen-navy outline-none transition-all duration-200 placeholder:text-katen-body focus:border-katen-primary focus:ring-4 focus:ring-katen-primary/10'
                      required
                    />
                  </div>
                </div>

                <div className='mt-3'>
                  <textarea
                    value={replyContent}
                    onChange={(event) =>
                      onReplyContentChange(event.target.value)
                    }
                    placeholder='Write your reply...'
                    rows={4}
                    className='w-full resize-y rounded-2xl border border-katen-border bg-white px-4 py-3 text-sm leading-6 text-katen-navy outline-none transition-all duration-200 placeholder:text-katen-body focus:border-katen-primary focus:ring-4 focus:ring-katen-primary/10'
                    required
                  />
                </div>

                <div className='mt-3.5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                  <p className='text-[11px] text-katen-body'>
                    Your email will not be displayed publicly.
                  </p>

                  <button
                    type='submit'
                    disabled={submitting}
                    className='inline-flex items-center justify-center gap-2 rounded-full bg-katen-gradient px-5 py-2.5 text-xs font-extrabold text-white shadow-katen-btn transition-all duration-200 hover:-translate-y-0.5 hover:bg-katen-gradient-hover active:scale-95 disabled:cursor-not-allowed disabled:opacity-60'
                  >
                    <Send className='h-3.5 w-3.5' />
                    {submitting ? 'Sending...' : 'Post Reply'}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>

      {review.replies && review.replies.length > 0 && (
        <div className='relative mt-3 space-y-3 border-l-2 border-katen-primary/25 pl-3 sm:pl-6'>
          {review.replies.map((reply) => (
            <ReviewItem
              key={reply.id}
              review={reply}
              depth={depth + 1}
              replyingTo={replyingTo}
              replyName={replyName}
              replyEmail={replyEmail}
              replyContent={replyContent}
              submitting={submitting}
              onReplyNameChange={onReplyNameChange}
              onReplyEmailChange={onReplyEmailChange}
              onReplyContentChange={onReplyContentChange}
              onStartReply={onStartReply}
              onCancelReply={onCancelReply}
              onSubmitReply={onSubmitReply}
            />
          ))}
        </div>
      )}
    </article>
  )
}

export default function ReviewsSection({
  reviews,
  articleId,
  createReview,
}: ReviewsSectionProps) {
  const [showAll, setShowAll] = useState(false)
  const [replyingTo, setReplyingTo] = useState<string | null>(null)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [content, setContent] = useState('')
  const [rating, setRating] = useState(5)

  const [replyName, setReplyName] = useState('')
  const [replyEmail, setReplyEmail] = useState('')
  const [replyContent, setReplyContent] = useState('')

  const [hoverRating, setHoverRating] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const reviewTree = useMemo(() => buildTree(reviews), [reviews])

  const ratedReviews = useMemo(
    () => reviews.filter((review) => typeof review.rating === 'number'),
    [reviews],
  )

  const averageRating = useMemo(() => {
    if (!ratedReviews.length) return 0
    return (
      ratedReviews.reduce((total, review) => total + (review.rating || 0), 0) /
      ratedReviews.length
    )
  }, [ratedReviews])

  const displayedReviews = showAll ? reviewTree : reviewTree.slice(0, 3)

  async function handleCreateReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!name.trim() || !email.trim() || !content.trim()) {
      setError('Please fill in all required fields.')
      return
    }

    setSubmitting(true)
    setError('')
    setSuccess('')

    try {
      const result = await createReview({
        articleId,
        content: content.trim(),
        name: name.trim(),
        email: email.trim(),
        rating,
        parentId: null,
      })

      if (!result.success) {
        setError(result.message || 'Unable to submit your review.')
        return
      }

      setContent('')
      setRating(5)
      setSuccess('Your review has been submitted successfully.')
      setTimeout(() => setSuccess(''), 4000)
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleReply(
    event: FormEvent<HTMLFormElement>,
    parentId: string,
  ) {
    event.preventDefault()

    if (!replyName.trim() || !replyEmail.trim() || !replyContent.trim()) {
      setError('Please fill in all reply fields.')
      return
    }

    setSubmitting(true)
    setError('')
    setSuccess('')

    try {
      const result = await createReview({
        articleId,
        content: replyContent.trim(),
        name: replyName.trim(),
        email: replyEmail.trim(),
        rating: null,
        parentId,
      })

      if (!result.success) {
        setError(result.message || 'Unable to submit your reply.')
        return
      }

      setReplyContent('')
      setReplyingTo(null)
      setSuccess('Your reply has been submitted successfully.')
      setTimeout(() => setSuccess(''), 4000)
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  function startReply(reviewId: string) {
    setReplyingTo(reviewId)
    setError('')
    setSuccess('')
  }

  function cancelReply() {
    setReplyingTo(null)
    setReplyContent('')
    setError('')
  }

  function renderStars(value: number, interactive = false) {
    const currentValue = interactive ? hoverRating || rating : value

    return (
      <div className='flex items-center gap-1'>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type={interactive ? 'button' : undefined}
            disabled={!interactive}
            onMouseEnter={() => interactive && setHoverRating(star)}
            onMouseLeave={() => interactive && setHoverRating(0)}
            onClick={() => interactive && setRating(star)}
            className={
              interactive
                ? 'rounded-full p-1 transition-all duration-200 hover:scale-115 active:scale-95'
                : 'cursor-default'
            }
            aria-label={interactive ? `Rate ${star} out of 5` : undefined}
          >
            <Star
              className={`h-5 w-5 transition-colors duration-200 ${
                star <= currentValue
                  ? 'fill-katen-primary text-katen-primary'
                  : 'text-katen-border'
              }`}
            />
          </button>
        ))}
      </div>
    )
  }

  return (
    <section
      id='reviews'
      className='relative mt-14 border-t border-katen-border pt-10 sm:mt-16 sm:pt-12'
    >
      <div className='relative'>
        <div className='flex flex-col justify-between gap-6 sm:flex-row sm:items-end'>
          <div>
            <div className='mb-3 inline-flex items-center gap-2 rounded-full bg-katen-surface px-3.5 py-1.5 text-katen-primary'>
              <MessageCircle className='h-3.5 w-3.5' />
              <span className='text-[10px] font-extrabold uppercase tracking-[0.18em]'>
                Community
              </span>
            </div>

            <h2 className='text-2xl font-extrabold tracking-tight text-katen-navy sm:text-3xl'>
              Reader Reviews
            </h2>
            <WaveAccent />

            <p className='mt-3 max-w-xl text-sm leading-relaxed text-katen-body'>
              See what other readers think and join the conversation.
            </p>
          </div>

          {ratedReviews.length > 0 && (
            <div className='flex w-fit items-center gap-3 rounded-2xl border border-katen-border bg-white px-4 py-3 shadow-katen-card transition-all duration-300 hover:border-katen-primary/35'>
              <div className='flex h-10 w-10 items-center justify-center rounded-full bg-katen-surface text-katen-primary'>
                <Star className='h-5 w-5 fill-katen-primary' />
              </div>

              <div>
                <div className='flex items-center gap-2'>
                  <span className='text-lg font-extrabold text-katen-navy'>
                    {averageRating.toFixed(1)}
                  </span>
                  <RatingStars rating={Math.round(averageRating)} size='md' />
                </div>

                <p className='text-[10px] font-semibold text-katen-body'>
                  Based on {ratedReviews.length}{' '}
                  {ratedReviews.length === 1 ? 'review' : 'reviews'}
                </p>
              </div>
            </div>
          )}
        </div>

        {error && (
          <div className='mt-6 flex items-start gap-3 rounded-2xl border border-katen-primary/35 bg-katen-surface px-4 py-3 text-sm text-katen-primary'>
            <X className='mt-0.5 h-4 w-4 shrink-0' />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className='mt-6 flex items-start gap-3 rounded-2xl border border-katen-border bg-white px-4 py-3 text-sm font-medium text-katen-navy shadow-katen-card'>
            <CheckCircle2 className='mt-0.5 h-4 w-4 shrink-0 text-katen-primary' />
            <span>{success}</span>
          </div>
        )}

        {reviews.length > 0 ? (
          <div className='mt-8 space-y-4'>
            {displayedReviews.map((review) => (
              <ReviewItem
                key={review.id}
                review={review}
                replyingTo={replyingTo}
                replyName={replyName}
                replyEmail={replyEmail}
                replyContent={replyContent}
                submitting={submitting}
                onReplyNameChange={setReplyName}
                onReplyEmailChange={setReplyEmail}
                onReplyContentChange={setReplyContent}
                onStartReply={startReply}
                onCancelReply={cancelReply}
                onSubmitReply={handleReply}
              />
            ))}

            {reviewTree.length > 3 && (
              <div className='pt-3 text-center'>
                <button
                  type='button'
                  onClick={() => setShowAll((value) => !value)}
                  className='inline-flex items-center rounded-full border border-katen-border bg-white px-6 py-2.5 text-sm font-bold text-katen-navy shadow-katen-card transition-all duration-200 hover:-translate-y-0.5 hover:border-katen-primary/40 hover:text-katen-primary active:scale-95'
                >
                  {showAll
                    ? 'Show fewer reviews'
                    : `View all ${reviewTree.length} conversations`}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className='mt-8 overflow-hidden rounded-2xl border border-dashed border-katen-border bg-white px-6 py-14 text-center shadow-katen-card'>
            <div className='mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-katen-gradient text-white shadow-katen-btn'>
              <MessageCircle className='h-6 w-6' />
            </div>

            <h3 className='mt-5 text-lg font-extrabold text-katen-navy'>
              No reviews yet
            </h3>
            <WaveAccent centered />

            <p className='mx-auto mt-3 max-w-sm text-sm leading-relaxed text-katen-body'>
              Be the first reader to share your thoughts about this article.
            </p>
          </div>
        )}

        <div className='relative mt-10 overflow-hidden rounded-2xl border border-katen-border bg-white shadow-katen-card'>
          <div className='h-1 bg-katen-gradient' />

          <div className='p-5 sm:p-7'>
            <div className='mb-7'>
              <div className='flex items-start gap-3.5'>
                <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-katen-surface text-katen-primary'>
                  <MessageCircle className='h-5 w-5' />
                </div>

                <div>
                  <h3 className='text-xl font-extrabold text-katen-navy'>
                    Share your thoughts
                  </h3>
                  <WaveAccent />

                  <p className='mt-2.5 text-sm leading-relaxed text-katen-body'>
                    Enjoyed the article? Tell other readers what you think.
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleCreateReview} className='space-y-5'>
              <div className='grid gap-4 sm:grid-cols-2'>
                <div>
                  <label className='mb-2 block text-xs font-extrabold text-katen-navy'>
                    Your name
                  </label>

                  <div className='relative'>
                    <User className='pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-katen-body' />
                    <input
                      type='text'
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder='Enter your name'
                      autoComplete='name'
                      className='w-full rounded-full border border-katen-border bg-white py-3 pl-10 pr-4 text-sm text-katen-navy outline-none transition-all duration-200 placeholder:text-katen-body focus:border-katen-primary focus:ring-4 focus:ring-katen-primary/10'
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className='mb-2 block text-xs font-extrabold text-katen-navy'>
                    Email address
                  </label>

                  <div className='relative'>
                    <Mail className='pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-katen-body' />
                    <input
                      type='email'
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder='you@example.com'
                      autoComplete='email'
                      className='w-full rounded-full border border-katen-border bg-white py-3 pl-10 pr-4 text-sm text-katen-navy outline-none transition-all duration-200 placeholder:text-katen-body focus:border-katen-primary focus:ring-4 focus:ring-katen-primary/10'
                      required
                    />
                  </div>

                  <p className='mt-1.5 text-[11px] text-katen-body'>
                    Your email will remain private.
                  </p>
                </div>
              </div>

              <div>
                <label className='mb-2 block text-xs font-extrabold text-katen-navy'>
                  How would you rate this article?
                </label>

                <div className='flex w-fit items-center gap-3 rounded-full border border-katen-border bg-katen-surface/60 px-4 py-2'>
                  {renderStars(rating, true)}
                  <span className='border-l border-katen-border pl-3 text-xs font-extrabold text-katen-navy'>
                    {rating}/5
                  </span>
                </div>
              </div>

              <div>
                <label className='mb-2 block text-xs font-extrabold text-katen-navy'>
                  Your review
                </label>

                <textarea
                  value={content}
                  onChange={(event) => setContent(event.target.value)}
                  placeholder='What did you think about this article?'
                  rows={5}
                  className='w-full resize-y rounded-2xl border border-katen-border bg-white px-4 py-3.5 text-sm leading-relaxed text-katen-navy outline-none transition-all duration-200 placeholder:text-katen-body focus:border-katen-primary focus:ring-4 focus:ring-katen-primary/10'
                  required
                />
              </div>

              <div className='flex flex-col gap-4 border-t border-katen-border pt-5 sm:flex-row sm:items-center sm:justify-between'>
                <p className='text-xs leading-5 text-katen-body'>
                  By submitting, you agree to keep the discussion respectful and
                  helpful.
                </p>

                <button
                  type='submit'
                  disabled={submitting}
                  className='inline-flex items-center justify-center gap-2 rounded-full bg-katen-gradient px-6 py-3 text-sm font-extrabold text-white shadow-katen-btn transition-all duration-200 hover:-translate-y-0.5 hover:bg-katen-gradient-hover active:scale-95 disabled:cursor-not-allowed disabled:opacity-60'
                >
                  <Send className='h-4 w-4' />
                  {submitting ? 'Submitting...' : 'Post Review'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
