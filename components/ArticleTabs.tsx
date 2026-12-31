'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { BookOpen } from 'lucide-react'

type ArticleItem = {
  id: string
  title: string
  slug: string
  image: string | null
  date: string
}

type Props = {
  popular: ArticleItem[]
  recent: ArticleItem[]
}

export default function ArticleTabs({ popular, recent }: Props) {
  const [activeTab, setActiveTab] = useState<'popular' | 'recent'>('popular')

  const articles = activeTab === 'popular' ? popular : recent

  return (
    <aside className='rounded-xl border border-katen-border bg-white p-5 sm:p-7'>
      {/* Tabs */}
      <div className='grid grid-cols-2 gap-3'>
        <button
          type='button'
          onClick={() => setActiveTab('popular')}
          aria-pressed={activeTab === 'popular'}
          className={`rounded-full px-4 py-3 text-sm font-semibold transition-all ${
            activeTab === 'popular'
              ? 'bg-katen-gradient text-white'
              : 'border border-katen-border text-katen-body hover:text-katen-navy'
          }`}
        >
          Popular
        </button>

        <button
          type='button'
          onClick={() => setActiveTab('recent')}
          aria-pressed={activeTab === 'recent'}
          className={`rounded-full px-4 py-3 text-sm font-semibold transition-all ${
            activeTab === 'recent'
              ? 'bg-katen-gradient text-white'
              : 'border border-katen-border text-katen-body hover:text-katen-navy'
          }`}
        >
          Recent
        </button>
      </div>

      {/* Article list */}
      <div className='mt-4 divide-y divide-katen-border'>
        {articles.length === 0 ? (
          <p className='py-8 text-center text-sm text-katen-body'>
            No articles available.
          </p>
        ) : (
          articles.map((article) => (
            <Link
              key={article.id}
              href={`/articles/${article.slug}`}
              className='group flex items-center gap-4 py-5'
            >
              {/* Thumbnail */}
              <div className='relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-katen-surface sm:h-16 sm:w-16'>
                {article.image ? (
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes='64px'
                    className='object-cover transition-transform duration-300 group-hover:scale-110'
                  />
                ) : (
                  <BookOpen className='absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 text-katen-body' />
                )}
              </div>

              {/* Title and date */}
              <div className='min-w-0'>
                <h3 className='line-clamp-2 text-sm font-bold leading-snug text-katen-navy transition-colors group-hover:text-katen-primary sm:text-base'>
                  {article.title}
                </h3>

                <p className='mt-1.5 text-xs text-katen-body sm:text-sm'>
                  {article.date}
                </p>
              </div>
            </Link>
          ))
        )}
      </div>
    </aside>
  )
}
