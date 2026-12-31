'use client'

import { useEffect, useState, useTransition } from 'react'
import { Check, Loader2, Plus, UserMinus } from 'lucide-react'
import { toggleFollowTopic } from '@/utils/actions'

type Props = {
  topicId: string
  initialFollowing: boolean
  className?: string
}

export default function FollowTopicButton({
  topicId,
  initialFollowing,
  className = '',
}: Props) {
  const [following, setFollowing] = useState(initialFollowing)
  const [hovered, setHovered] = useState(false)
  const [pulse, setPulse] = useState(false)
  const [isPending, startTransition] = useTransition()

  useEffect(() => {
    setFollowing(initialFollowing)
  }, [initialFollowing])

  function dispatchToast(message: string) {
    window.dispatchEvent(
      new CustomEvent('app:toast', {
        detail: message,
      }),
    )
  }

  function handleToggle() {
    if (isPending) return

    const previousState = following
    const optimisticState = !previousState

    setFollowing(optimisticState)
    setPulse(true)
    window.setTimeout(() => setPulse(false), 320)

    startTransition(async () => {
      try {
        const result = await toggleFollowTopic(topicId)

        if (result?.success) {
          const nextState = Boolean(result.following)
          setFollowing(nextState)
          dispatchToast(
            nextState
              ? 'You are now following this topic.'
              : 'Topic unfollowed.',
          )
        } else {
          setFollowing(previousState)
          dispatchToast(
            result?.error || result?.message || 'Could not update topic.',
          )
        }
      } catch {
        setFollowing(previousState)
        dispatchToast('Something went wrong. Please try again.')
      }
    })
  }

  const showUnfollow = following && !isPending && hovered

  return (
    <button
      type='button'
      onClick={handleToggle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      disabled={isPending}
      aria-pressed={following}
      aria-busy={isPending}
      className={`group relative inline-flex min-w-[144px] items-center justify-center gap-2 overflow-hidden rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-katen-primary/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-65 ${
        pulse ? 'scale-[1.03]' : ''
      } ${
        following
          ? showUnfollow
            ? 'border border-katen-primary/40 bg-katen-surface text-katen-primary shadow-sm'
            : 'border border-katen-border bg-white text-katen-navy shadow-katen-card hover:border-katen-primary/30'
          : 'bg-katen-gradient text-white shadow-katen-btn hover:-translate-y-0.5 hover:bg-katen-gradient-hover hover:shadow-lg'
      } ${className}`}
    >
      <span className='relative flex h-4 w-4 items-center justify-center'>
        {isPending ? (
          <Loader2 className='h-4 w-4 animate-spin' />
        ) : following ? (
          showUnfollow ? (
            <UserMinus className='h-4 w-4 transition-transform duration-200' />
          ) : (
            <Check className='h-4 w-4 text-katen-primary transition-transform duration-200' />
          )
        ) : (
          <Plus className='h-4 w-4 transition-transform duration-200 group-hover:rotate-90' />
        )}
      </span>

      <span className='transition-opacity duration-150'>
        {isPending
          ? 'Updating...'
          : following
            ? showUnfollow
              ? 'Unfollow'
              : 'Following'
            : 'Follow topic'}
      </span>
    </button>
  )
}
