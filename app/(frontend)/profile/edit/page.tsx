import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowLeft, Camera, Save, ShieldCheck, User } from 'lucide-react'
import { getCurrentUser, updateProfile } from '@/utils/actions'
import ImageUpload from '@/components/ImageUpload'
import { redirect } from 'next/navigation'

export const metadata: Metadata = {
  title: 'Edit Profile | Education With Hamza',
  description: 'Update your Education With Hamza author profile.',
  robots: { index: false, follow: false },
}

export const dynamic = 'force-dynamic'

function WaveAccent() {
  return (
    <svg
      width='44'
      height='8'
      viewBox='0 0 44 8'
      fill='none'
      aria-hidden='true'
      className='mt-2 text-katen-primary'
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

export default async function EditProfilePage() {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const initials = user.name?.trim()?.charAt(0)?.toUpperCase() || 'E'

  return (
    <main className='min-h-screen bg-bgPrimary px-4 py-8 text-katen-navy sm:px-6 lg:px-8 lg:py-12'>
      <div className='mx-auto max-w-5xl'>
        <Link
          href='/profile'
          className='group inline-flex items-center gap-2 rounded-full border border-katen-border bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-katen-body shadow-katen-card transition-all hover:-translate-y-0.5 hover:border-katen-primary/40 hover:text-katen-primary'
        >
          <ArrowLeft className='h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5' />
          Back to profile
        </Link>

        <header className='mb-8 mt-7 overflow-hidden rounded-2xl border border-katen-border bg-white shadow-katen-card'>
          <div className='h-1.5 w-full bg-katen-gradient' />
          <div className='flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8'>
            <div>
              <span className='inline-flex items-center rounded-full bg-katen-surface px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.22em] text-katen-primary'>
                Account
              </span>
              <h1 className='mt-3 text-3xl font-extrabold tracking-tight text-katen-navy sm:text-4xl'>
                Edit your profile
              </h1>
              <WaveAccent />
              <p className='mt-3 text-sm leading-relaxed text-katen-body'>
                Keep your author profile current for readers across Education
                With Hamza.
              </p>
            </div>

            {user.email ? (
              <div className='rounded-xl border border-katen-border bg-katen-surface/70 px-4 py-2.5 text-xs font-semibold text-katen-body'>
                Signed in as{' '}
                <span className='font-bold text-katen-navy'>{user.email}</span>
              </div>
            ) : null}
          </div>
        </header>

        <form
          action={updateProfile}
          encType='multipart/form-data'
          className='grid gap-7 lg:grid-cols-[minmax(0,1fr)_310px]'
        >
          <div className='space-y-6'>
            <section className='rounded-2xl border border-katen-border bg-white p-6 shadow-katen-card sm:p-8'>
              <label
                htmlFor='name'
                className='block text-[11px] font-extrabold uppercase tracking-[0.18em] text-katen-navy'
              >
                Display name
              </label>
              <input
                id='name'
                name='name'
                defaultValue={user.name}
                required
                placeholder='Enter your display name'
                className='mt-3 w-full rounded-2xl border border-katen-border bg-bgPrimary px-4 py-3.5 text-base font-semibold text-katen-navy outline-none transition-all placeholder:text-katen-body/60 focus:border-katen-primary focus:bg-white focus:ring-4 focus:ring-katen-primary/10 sm:text-lg'
              />
              <p className='mt-3 text-xs leading-relaxed text-katen-body'>
                This name appears beside your articles, reviews, and on your
                public author profile.
              </p>
            </section>

            <section className='flex items-start gap-3.5 rounded-2xl border border-katen-border bg-katen-surface/60 p-5 text-sm text-katen-body'>
              <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-katen-primary ring-1 ring-katen-border'>
                <ShieldCheck className='h-4 w-4' />
              </div>
              <div>
                <p className='font-bold text-katen-navy'>Profile tips</p>
                <p className='mt-0.5 text-xs leading-relaxed'>
                  Use a clear portrait photo and your real or pen name so
                  students can recognize your guides quickly.
                </p>
              </div>
            </section>
          </div>

          <aside className='space-y-5 lg:sticky lg:top-24 lg:self-start'>
            <div className='overflow-hidden rounded-2xl border border-katen-border bg-white shadow-katen-card'>
              <div className='h-1 w-full bg-katen-gradient' />
              <div className='p-6'>
                <div className='flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-katen-navy'>
                  <Camera className='h-4 w-4 text-katen-primary' />
                  Profile photo
                </div>

                <div className='relative mx-auto my-6 h-28 w-28 overflow-hidden rounded-full bg-katen-surface ring-4 ring-katen-surface shadow-katen-card'>
                  {user.image ? (
                    <Image
                      src={user.image}
                      alt={user.name || 'Profile photo'}
                      fill
                      sizes='112px'
                      className='object-cover object-top'
                    />
                  ) : (
                    <div className='flex h-full w-full flex-col items-center justify-center bg-katen-gradient text-white'>
                      <User className='h-6 w-6 opacity-90' />
                      <span className='mt-0.5 text-xs font-extrabold'>
                        {initials}
                      </span>
                    </div>
                  )}
                </div>

                <ImageUpload name='image' />
              </div>
            </div>

            <button
              type='submit'
              className='flex w-full items-center justify-center gap-2 rounded-full bg-katen-gradient px-5 py-3.5 text-xs font-extrabold uppercase tracking-[0.18em] text-white shadow-katen-btn transition-all duration-200 hover:-translate-y-0.5 hover:bg-katen-gradient-hover active:scale-95'
            >
              <Save className='h-4 w-4' />
              Save changes
            </button>
          </aside>
        </form>
      </div>
    </main>
  )
}
