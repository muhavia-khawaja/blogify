'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

import {
  AlignJustify,
  ArrowDown,
  ArrowUp,
  BookOpen,
  Check,
  ChevronDown,
  Clock,
  Columns3,
  Gauge,
  Maximize2,
  Minus,
  Moon,
  Palette,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Settings2,
  Type,
  X,
} from 'lucide-react'

interface ReadingModeProps {
  longDesc: string
  title?: string
}

type Theme = 'light' | 'cream' | 'sepia' | 'dark' | 'black'

type TextColor =
  | 'auto'
  | 'black'
  | 'dark'
  | 'blue'
  | 'brown'
  | 'gray'
  | 'cream'
  | 'white'

type FontSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl'
type LineHeight = 'normal' | 'relaxed' | 'loose'
type ReadingWidth = 'narrow' | 'comfortable' | 'wide'
type FontFamily = 'system' | 'serif' | 'sans' | 'mono'
type ParagraphSpacing = 'compact' | 'normal' | 'spacious'
type ScrollSpeed = 'slow' | 'medium' | 'fast'

type TranslationEventDetail = {
  title: string
  content: string
  language: string
  translated: boolean
}

type ReadingSettings = {
  theme: Theme
  textColor: TextColor
  fontSize: FontSize
  lineHeight: LineHeight
  readingWidth: ReadingWidth
  fontFamily: FontFamily
  paragraphSpacing: ParagraphSpacing
  boldText: boolean
  scrollSpeed: ScrollSpeed
}

const STORAGE_KEY = 'reading-mode-settings'

const DEFAULT_SETTINGS: ReadingSettings = {
  theme: 'light',
  textColor: 'auto',
  fontSize: 'md',
  lineHeight: 'relaxed',
  readingWidth: 'comfortable',
  fontFamily: 'system',
  paragraphSpacing: 'normal',
  boldText: false,
  scrollSpeed: 'medium',
}

const THEMES: {
  id: Theme
  name: string
  background: string
  foreground: string
  muted: string
  border: string
  surface: string
  accent: string
}[] = [
  {
    id: 'light',
    name: 'White',
    background: '#ffffff',
    foreground: '#202124',
    muted: '#64748b',
    border: '#e2e8f0',
    surface: '#f8fafc',
    accent: '#3d348b',
  },
  {
    id: 'cream',
    name: 'Cream',
    background: '#fffdf5',
    foreground: '#40392d',
    muted: '#786e5d',
    border: '#e8dfc8',
    surface: '#f8f3e6',
    accent: '#806016',
  },
  {
    id: 'sepia',
    name: 'Sepia',
    background: '#f4ecd8',
    foreground: '#493b2a',
    muted: '#79674e',
    border: '#d9c9aa',
    surface: '#ece1c8',
    accent: '#885b29',
  },
  {
    id: 'dark',
    name: 'Dark',
    background: '#18181b',
    foreground: '#e4e4e7',
    muted: '#a1a1aa',
    border: '#3f3f46',
    surface: '#27272a',
    accent: '#a5a3ff',
  },
  {
    id: 'black',
    name: 'Black',
    background: '#000000',
    foreground: '#f4f4f5',
    muted: '#a1a1aa',
    border: '#303030',
    surface: '#171717',
    accent: '#b5b3ff',
  },
]

const TEXT_COLORS: {
  id: TextColor
  name: string
  color: string
}[] = [
  { id: 'auto', name: 'Auto', color: 'transparent' },
  { id: 'black', name: 'Black', color: '#000000' },
  { id: 'dark', name: 'Dark Gray', color: '#1f2937' },
  { id: 'blue', name: 'Blue', color: '#1e40af' },
  { id: 'brown', name: 'Brown', color: '#795332' },
  { id: 'gray', name: 'Gray', color: '#6b7280' },
  { id: 'cream', name: 'Cream', color: '#f5ead2' },
  { id: 'white', name: 'White', color: '#ffffff' },
]

const FONT_SIZES: {
  id: FontSize
  label: string
  size: string
}[] = [
  { id: 'sm', label: 'Small', size: '0.9375rem' },
  { id: 'md', label: 'Normal', size: '1.0625rem' },
  { id: 'lg', label: 'Large', size: '1.25rem' },
  { id: 'xl', label: 'Extra Large', size: '1.5rem' },
  { id: '2xl', label: 'Huge', size: '1.875rem' },
]

const LINE_HEIGHTS: {
  id: LineHeight
  label: string
  value: number
}[] = [
  { id: 'normal', label: 'Normal', value: 1.65 },
  { id: 'relaxed', label: 'Relaxed', value: 1.9 },
  { id: 'loose', label: 'Loose', value: 2.2 },
]

const WIDTHS: {
  id: ReadingWidth
  label: string
  value: string
}[] = [
  { id: 'narrow', label: 'Narrow', value: '42rem' },
  { id: 'comfortable', label: 'Comfortable', value: '52rem' },
  { id: 'wide', label: 'Wide', value: '72rem' },
]

const FONT_FAMILIES: {
  id: FontFamily
  label: string
  value: string
}[] = [
  {
    id: 'system',
    label: 'System',
    value: 'system-ui, -apple-system, sans-serif',
  },
  {
    id: 'serif',
    label: 'Serif',
    value: 'Georgia, "Times New Roman", serif',
  },
  {
    id: 'sans',
    label: 'Sans',
    value: 'Arial, Helvetica, sans-serif',
  },
  {
    id: 'mono',
    label: 'Mono',
    value: '"Courier New", monospace',
  },
]

const PARAGRAPH_SPACING: {
  id: ParagraphSpacing
  label: string
  value: string
}[] = [
  { id: 'compact', label: 'Compact', value: '0.75em' },
  { id: 'normal', label: 'Normal', value: '1.25em' },
  { id: 'spacious', label: 'Spacious', value: '1.8em' },
]

const SCROLL_SPEEDS: {
  id: ScrollSpeed
  label: string
  value: number
}[] = [
  { id: 'slow', label: 'Slow', value: 15 },
  { id: 'medium', label: 'Medium', value: 30 },
  { id: 'fast', label: 'Fast', value: 50 },
]

const RTL_LANGUAGES = ['ur', 'ar', 'fa', 'ps']

function validateSettings(value: unknown): ReadingSettings {
  if (!value || typeof value !== 'object') {
    return DEFAULT_SETTINGS
  }

  const s = value as Partial<ReadingSettings>

  return {
    theme: THEMES.some((x) => x.id === s.theme)
      ? s.theme!
      : DEFAULT_SETTINGS.theme,

    textColor: TEXT_COLORS.some((x) => x.id === s.textColor)
      ? s.textColor!
      : DEFAULT_SETTINGS.textColor,

    fontSize: FONT_SIZES.some((x) => x.id === s.fontSize)
      ? s.fontSize!
      : DEFAULT_SETTINGS.fontSize,

    lineHeight: LINE_HEIGHTS.some((x) => x.id === s.lineHeight)
      ? s.lineHeight!
      : DEFAULT_SETTINGS.lineHeight,

    readingWidth: WIDTHS.some((x) => x.id === s.readingWidth)
      ? s.readingWidth!
      : DEFAULT_SETTINGS.readingWidth,

    fontFamily: FONT_FAMILIES.some((x) => x.id === s.fontFamily)
      ? s.fontFamily!
      : DEFAULT_SETTINGS.fontFamily,

    paragraphSpacing: PARAGRAPH_SPACING.some((x) => x.id === s.paragraphSpacing)
      ? s.paragraphSpacing!
      : DEFAULT_SETTINGS.paragraphSpacing,

    boldText: typeof s.boldText === 'boolean' ? s.boldText : false,

    scrollSpeed: SCROLL_SPEEDS.some((x) => x.id === s.scrollSpeed)
      ? s.scrollSpeed!
      : DEFAULT_SETTINGS.scrollSpeed,
  }
}

export default function ReadingMode({
  longDesc,
  title = 'Reading Mode',
}: ReadingModeProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [settings, setSettings] = useState<ReadingSettings>(DEFAULT_SETTINGS)

  const [loaded, setLoaded] = useState(false)
  const [progress, setProgress] = useState(0)
  const [autoScroll, setAutoScroll] = useState(false)

  const [readingTitle, setReadingTitle] = useState(title)
  const [readingContent, setReadingContent] = useState(longDesc)
  const [language, setLanguage] = useState('en')
  const [isTranslated, setIsTranslated] = useState(false)

  const scrollRef = useRef<HTMLElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const settingsRef = useRef<HTMLDivElement>(null)
  const openButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const settingsButtonRef = useRef<HTMLButtonElement>(null)

  const currentTheme = THEMES.find((x) => x.id === settings.theme) || THEMES[0]

  const currentFontSize =
    FONT_SIZES.find((x) => x.id === settings.fontSize) || FONT_SIZES[1]

  const currentLineHeight =
    LINE_HEIGHTS.find((x) => x.id === settings.lineHeight) || LINE_HEIGHTS[1]

  const currentWidth =
    WIDTHS.find((x) => x.id === settings.readingWidth) || WIDTHS[1]

  const currentFont =
    FONT_FAMILIES.find((x) => x.id === settings.fontFamily) || FONT_FAMILIES[0]

  const currentSpacing =
    PARAGRAPH_SPACING.find((x) => x.id === settings.paragraphSpacing) ||
    PARAGRAPH_SPACING[1]

  const currentSpeed =
    SCROLL_SPEEDS.find((x) => x.id === settings.scrollSpeed) || SCROLL_SPEEDS[1]

  const isRTL = RTL_LANGUAGES.includes(language.toLowerCase().split('-')[0])

  const isDark = settings.theme === 'dark' || settings.theme === 'black'

  const currentTextColor =
    settings.textColor === 'auto'
      ? currentTheme.foreground
      : TEXT_COLORS.find((x) => x.id === settings.textColor)?.color ||
        currentTheme.foreground

  const updateSetting = <K extends keyof ReadingSettings>(
    key: K,
    value: ReadingSettings[K],
  ) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }))
  }

  /*
   * Load saved preferences before enabling persistence.
   */
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)

      if (saved) {
        setSettings(validateSettings(JSON.parse(saved)))
      }
    } catch {
      // Ignore invalid or unavailable localStorage.
    } finally {
      setLoaded(true)
    }
  }, [])

  /*
   * Save preferences.
   */
  useEffect(() => {
    if (!loaded) return

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    } catch {
      // Storage may be unavailable.
    }
  }, [settings, loaded])

  /*
   * Synchronize article content.
   */
  useEffect(() => {
    setReadingTitle(title)
    setReadingContent(longDesc)
    setLanguage('en')
    setIsTranslated(false)
    setProgress(0)
    setAutoScroll(false)

    scrollRef.current?.scrollTo({ top: 0 })
  }, [title, longDesc])

  /*
   * Support translated articles.
   */
  useEffect(() => {
    const handleTranslation = (event: Event) => {
      const detail = (event as CustomEvent<TranslationEventDetail>).detail

      if (!detail) return

      setReadingTitle(detail.title || title)
      setReadingContent(detail.content || longDesc)
      setLanguage(detail.language || 'en')
      setIsTranslated(Boolean(detail.translated))
      setAutoScroll(false)
      setProgress(0)

      scrollRef.current?.scrollTo({ top: 0 })
    }

    window.addEventListener('article-translation', handleTranslation)

    return () => {
      window.removeEventListener('article-translation', handleTranslation)
    }
  }, [title, longDesc])

  /*
   * Calculate reading time.
   */
  const wordCount = useMemo(() => {
    if (!readingContent) return 0

    const document = new DOMParser().parseFromString(
      readingContent,
      'text/html',
    )

    document.querySelectorAll('script, style').forEach((el) => {
      el.remove()
    })

    const content = document.body.textContent || ''

    return content.trim().split(/\s+/).filter(Boolean).length
  }, [readingContent])

  const readingMinutes = Math.max(1, Math.ceil(wordCount / 200))

  /*
   * Prevent background scrolling.
   */
  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      openButtonRef.current?.focus()
    }
  }, [isOpen])

  /*
   * Reading progress.
   */
  useEffect(() => {
    if (!isOpen) return

    const element = scrollRef.current

    if (!element) return

    const calculateProgress = () => {
      const available = element.scrollHeight - element.clientHeight

      const percentage =
        available > 0 ? (element.scrollTop / available) * 100 : 100

      setProgress(Math.min(100, Math.max(0, percentage)))
    }

    calculateProgress()

    element.addEventListener('scroll', calculateProgress, { passive: true })

    const observer = new ResizeObserver(calculateProgress)

    observer.observe(element)

    if (element.firstElementChild) {
      observer.observe(element.firstElementChild)
    }

    return () => {
      element.removeEventListener('scroll', calculateProgress)

      observer.disconnect()
    }
  }, [
    isOpen,
    readingContent,
    settings.fontSize,
    settings.lineHeight,
    settings.readingWidth,
    settings.paragraphSpacing,
    settings.fontFamily,
    settings.boldText,
  ])

  /*
   * Smooth automatic scrolling.
   */
  useEffect(() => {
    if (!isOpen || !autoScroll || showSettings) return

    const element = scrollRef.current

    if (!element) return

    let frame = 0
    let previousTime = 0
    let position = element.scrollTop

    const tick = (time: number) => {
      if (!previousTime) previousTime = time

      const delta = Math.min(time - previousTime, 100)

      previousTime = time
      position += (currentSpeed.value * delta) / 1000

      element.scrollTop = position

      const atBottom =
        element.scrollTop + element.clientHeight >= element.scrollHeight - 2

      if (atBottom) {
        setAutoScroll(false)
        return
      }

      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(frame)
  }, [isOpen, autoScroll, showSettings, currentSpeed.value])

  /*
   * Keyboard shortcuts and focus trapping.
   */
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (showSettings) {
          setShowSettings(false)
          settingsButtonRef.current?.focus()
        } else {
          setAutoScroll(false)
          setIsOpen(false)
        }

        return
      }

      if (event.key === 'Tab') {
        const container = showSettings ? settingsRef.current : dialogRef.current

        if (!container) return

        const focusable = Array.from(
          container.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input, select, [tabindex="0"]',
          ),
        ).filter((el) => el.offsetParent !== null)

        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (!first || !last) return

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, showSettings])

  useEffect(() => {
    if (showSettings) {
      settingsRef.current?.focus()
    }
  }, [showSettings])

  const changeFontSize = (direction: number) => {
    const index = FONT_SIZES.findIndex((x) => x.id === settings.fontSize)

    const next = Math.max(0, Math.min(FONT_SIZES.length - 1, index + direction))

    updateSetting('fontSize', FONT_SIZES[next].id)
  }

  const resetSettings = () => {
    setSettings({ ...DEFAULT_SETTINGS })
    setAutoScroll(false)
  }

  const closeSettings = () => {
    setShowSettings(false)
    settingsButtonRef.current?.focus()
  }

  const closeReadingMode = () => {
    setAutoScroll(false)
    setShowSettings(false)
    setIsOpen(false)
  }

  const scrollToTop = () => {
    setAutoScroll(false)

    scrollRef.current?.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  const buttonStyle = {
    backgroundColor: currentTheme.surface,
    borderColor: currentTheme.border,
    color: currentTheme.foreground,
  }

  const selectedStyle = {
    backgroundColor: currentTheme.accent,
    borderColor: currentTheme.accent,
    color: isDark ? '#18181b' : '#ffffff',
  }

  const controlClass = `
    inline-flex shrink-0 items-center justify-center
    rounded-xl border transition-all duration-200
    hover:brightness-95 active:scale-95
    focus-visible:outline-2 focus-visible:outline-offset-2
    disabled:cursor-not-allowed disabled:opacity-30
  `

  const optionClass = `
    inline-flex items-center justify-center
    rounded-xl border px-3.5 py-2.5
    text-xs font-semibold sm:text-sm
    transition-all duration-200
    hover:brightness-95 active:scale-95
  `

  return (
    <>
      {/* Open Reading Mode */}
      <button
        ref={openButtonRef}
        type='button'
        onClick={() => {
          setIsOpen(true)
          setShowSettings(false)
        }}
        className='
          group inline-flex min-h-11 items-center
          justify-center gap-2.5 rounded-xl
          bg-[#3d348b] px-4 py-2.5
          text-sm font-semibold text-white
          shadow-sm transition-all duration-300
          hover:-translate-y-0.5 hover:bg-[#302873]
          hover:shadow-lg active:scale-95
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-[#7678ed]
          sm:px-5
        '
        aria-label='Open reading mode'
      >
        <BookOpen
          className='
            h-[18px] w-[18px]
            transition-transform duration-300
            group-hover:scale-110
          '
        />

        <span>Reading Mode</span>
      </button>

      {isOpen && (
        <div
          ref={dialogRef}
          role='dialog'
          aria-modal='true'
          aria-label='Reading mode'
          className='
            rm-root fixed inset-0 z-[99999]
            flex h-[100dvh] w-full flex-col
            overflow-hidden
          '
          style={{
            backgroundColor: currentTheme.background,
            color: currentTheme.foreground,
          }}
        >
          {/* Header */}
          <header
            className='relative z-30 shrink-0 border-b'
            style={{
              backgroundColor: currentTheme.background,
              borderColor: currentTheme.border,
            }}
          >
            <div
              className='
                mx-auto flex min-h-[68px]
                max-w-[1600px] items-center
                justify-between gap-3
                px-4 py-3 sm:min-h-[76px]
                sm:px-6 lg:px-10
              '
            >
              {/* Article identity */}
              <div className='flex min-w-0 items-center gap-3'>
                <div
                  className='
                    flex h-10 w-10 shrink-0
                    items-center justify-center
                    rounded-2xl sm:h-11 sm:w-11
                  '
                  style={{
                    backgroundColor: currentTheme.surface,
                    color: currentTheme.accent,
                  }}
                >
                  <BookOpen className='h-5 w-5' />
                </div>

                <div className='min-w-0'>
                  <div
                    className='
                      flex items-center gap-2
                      text-[10px] font-bold uppercase
                      tracking-[0.16em]
                    '
                    style={{ color: currentTheme.muted }}
                  >
                    <span>Reading Mode</span>

                    {isTranslated && (
                      <span
                        className='hidden rounded-full px-2 py-0.5 sm:inline'
                        style={{
                          backgroundColor: currentTheme.surface,
                          color: currentTheme.accent,
                        }}
                      >
                        Translated
                      </span>
                    )}
                  </div>

                  <h2
                    className='
                      mt-0.5 max-w-[42vw]
                      truncate text-sm font-bold
                      sm:max-w-[38vw] sm:text-base
                    '
                    title={readingTitle}
                  >
                    {readingTitle}
                  </h2>
                </div>
              </div>

              {/* Desktop controls */}
              <div className='ml-auto hidden items-center gap-2 md:flex'>
                <div
                  className='flex items-center overflow-hidden rounded-xl border'
                  style={buttonStyle}
                >
                  <button
                    type='button'
                    className='rm-icon-button'
                    onClick={() => changeFontSize(-1)}
                    disabled={settings.fontSize === 'sm'}
                    aria-label='Decrease font size'
                    title='Decrease font size'
                  >
                    <Minus size={16} />
                  </button>

                  <span className='px-2 text-xs font-bold'>Aa</span>

                  <button
                    type='button'
                    className='rm-icon-button'
                    onClick={() => changeFontSize(1)}
                    disabled={settings.fontSize === '2xl'}
                    aria-label='Increase font size'
                    title='Increase font size'
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <button
                  type='button'
                  className={`${controlClass} h-10 gap-2 px-3`}
                  style={autoScroll ? selectedStyle : buttonStyle}
                  onClick={() => setAutoScroll((v) => !v)}
                  aria-pressed={autoScroll}
                >
                  {autoScroll ? <Pause size={16} /> : <Play size={16} />}

                  <span className='text-xs font-semibold'>Auto scroll</span>
                </button>

                <button
                  ref={settingsButtonRef}
                  type='button'
                  className={`${controlClass} h-10 gap-2 px-3.5`}
                  style={buttonStyle}
                  onClick={() => setShowSettings(true)}
                  aria-expanded={showSettings}
                >
                  <Settings2 size={17} />

                  <span className='text-sm font-semibold'>Customize</span>
                </button>
              </div>

              {/* Close */}
              <button
                ref={closeButtonRef}
                type='button'
                onClick={closeReadingMode}
                className={`${controlClass} h-10 w-10`}
                style={buttonStyle}
                aria-label='Close reading mode'
                title='Close reading mode'
              >
                <X size={20} />
              </button>
            </div>

            {/* Reading progress */}
            <div
              className='h-[3px] w-full overflow-hidden'
              style={{ backgroundColor: currentTheme.border }}
              role='progressbar'
              aria-label='Reading progress'
              aria-valuenow={Math.round(progress)}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className='h-full rounded-r-full transition-[width] duration-150'
                style={{
                  width: `${progress}%`,
                  backgroundColor: currentTheme.accent,
                }}
              />
            </div>
          </header>

          {/* Main reading area */}
          <main
            ref={scrollRef}
            className='
              min-h-0 flex-1 overflow-y-auto
              overscroll-contain
            '
            onWheel={() => {
              if (autoScroll) setAutoScroll(false)
            }}
            onTouchStart={() => {
              if (autoScroll) setAutoScroll(false)
            }}
          >
            <article
              dir={isRTL ? 'rtl' : 'ltr'}
              lang={language}
              className='
                mx-auto w-full px-5
                pb-24 pt-8 sm:px-8 sm:pt-12
                lg:px-10 lg:pt-16
              '
              style={{
                maxWidth: currentWidth.value,
                color: currentTextColor,
              }}
            >
              {/* Article heading */}
              <div
                className='mb-8 border-b pb-7 sm:mb-10 sm:pb-9'
                style={{ borderColor: currentTheme.border }}
              >
                <div
                  className='
                    mb-5 inline-flex items-center
                    gap-2 rounded-full px-3 py-1.5
                    text-[11px] font-bold uppercase
                    tracking-wider
                  '
                  style={{
                    backgroundColor: currentTheme.surface,
                    color: currentTheme.accent,
                  }}
                >
                  <BookOpen size={14} />

                  {isTranslated ? 'Translated article' : 'Reading mode'}
                </div>

                <h1
                  className='
                    break-words text-[2rem]
                    font-extrabold leading-[1.2]
                    tracking-tight sm:text-4xl
                    lg:text-[3.1rem]
                  '
                  style={{
                    color: currentTextColor,
                    fontFamily: currentFont.value,
                  }}
                >
                  {readingTitle}
                </h1>

                {/* Article metadata */}
                <div
                  className='
                    mt-5 flex flex-wrap items-center
                    gap-x-5 gap-y-2 text-xs
                    sm:mt-6 sm:text-sm
                  '
                  style={{ color: currentTheme.muted }}
                >
                  <span className='inline-flex items-center gap-1.5'>
                    <Clock size={15} />
                    {readingMinutes} min read
                  </span>

                  <span className='inline-flex items-center gap-1.5'>
                    <AlignJustify size={15} />
                    {wordCount.toLocaleString()} words
                  </span>

                  <span className='inline-flex items-center gap-1.5'>
                    <Gauge size={15} />
                    {Math.round(progress)}% completed
                  </span>
                </div>
              </div>

              {/* Article content */}
              <div
                className={`
                  rm-content
                  ${settings.boldText ? 'rm-bold' : ''}
                `}
                style={
                  {
                    fontSize: currentFontSize.size,
                    lineHeight: currentLineHeight.value,
                    fontFamily: currentFont.value,
                    color: currentTextColor,
                    fontWeight: settings.boldText ? 600 : 400,
                    '--rm-paragraph-gap': currentSpacing.value,
                    '--rm-accent': currentTheme.accent,
                    '--rm-border': currentTheme.border,
                    '--rm-surface': currentTheme.surface,
                    '--rm-text': currentTextColor,
                  } as React.CSSProperties
                }
                dangerouslySetInnerHTML={{
                  __html: readingContent || '<p>No content available.</p>',
                }}
              />

              {/* End of article */}
              <div
                className='
                  mt-12 flex flex-col items-center
                  gap-3 border-t pt-8 text-center
                '
                style={{ borderColor: currentTheme.border }}
              >
                <div
                  className='
                    flex h-11 w-11 items-center
                    justify-center rounded-full
                  '
                  style={{
                    backgroundColor: currentTheme.surface,
                    color: currentTheme.accent,
                  }}
                >
                  <Check size={21} />
                </div>

                <p className='text-sm font-semibold'>End of article</p>

                <button
                  type='button'
                  onClick={scrollToTop}
                  className={`${controlClass} gap-2 px-4 py-2.5`}
                  style={buttonStyle}
                >
                  <ArrowUp size={16} />

                  <span className='text-sm font-semibold'>Back to top</span>
                </button>
              </div>
            </article>
          </main>

          {/* Desktop floating scroll controls */}
          <div
            className='
              pointer-events-none absolute bottom-6
              right-6 z-20 hidden flex-col gap-2 md:flex
            '
          >
            {progress > 5 && (
              <button
                type='button'
                onClick={scrollToTop}
                className='
                  pointer-events-auto flex h-11 w-11
                  items-center justify-center rounded-full
                  border shadow-lg transition-transform
                  hover:-translate-y-1
                '
                style={buttonStyle}
                aria-label='Scroll to top'
              >
                <ArrowUp size={19} />
              </button>
            )}
          </div>

          {/* Mobile bottom toolbar */}
          <div
            className='
              shrink-0 border-t px-3 pt-2.5
              pb-[max(0.75rem,env(safe-area-inset-bottom))]
              md:hidden
            '
            style={{
              backgroundColor: currentTheme.background,
              borderColor: currentTheme.border,
            }}
          >
            <div className='mx-auto flex max-w-lg items-center gap-2'>
              <div
                className='flex items-center rounded-xl border'
                style={buttonStyle}
              >
                <button
                  type='button'
                  className='rm-icon-button'
                  onClick={() => changeFontSize(-1)}
                  disabled={settings.fontSize === 'sm'}
                  aria-label='Decrease font size'
                >
                  <Minus size={16} />
                </button>

                <span className='px-1 text-xs font-bold'>Aa</span>

                <button
                  type='button'
                  className='rm-icon-button'
                  onClick={() => changeFontSize(1)}
                  disabled={settings.fontSize === '2xl'}
                  aria-label='Increase font size'
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                type='button'
                className={`${controlClass} h-11 w-11`}
                style={autoScroll ? selectedStyle : buttonStyle}
                onClick={() => setAutoScroll((v) => !v)}
                aria-label='Toggle auto scroll'
                aria-pressed={autoScroll}
              >
                {autoScroll ? <Pause size={18} /> : <Play size={18} />}
              </button>

              <button
                type='button'
                ref={settingsButtonRef}
                onClick={() => setShowSettings(true)}
                className={`${controlClass} h-11 flex-1 gap-2 px-3`}
                style={buttonStyle}
                aria-expanded={showSettings}
              >
                <Settings2 size={17} />

                <span className='text-xs font-semibold'>Customize</span>
              </button>

              <button
                type='button'
                onClick={scrollToTop}
                className={`${controlClass} h-11 w-11`}
                style={buttonStyle}
                aria-label='Scroll to top'
              >
                <ArrowUp size={17} />
              </button>
            </div>
          </div>

          {/* Customization panel */}
          {showSettings && (
            <div className='absolute inset-0 z-50'>
              {/* Backdrop */}
              <button
                type='button'
                className='rm-backdrop absolute inset-0 bg-black/40 backdrop-blur-[3px]'
                onClick={closeSettings}
                aria-label='Close customization'
                tabIndex={-1}
              />

              {/* Desktop side panel / mobile bottom sheet */}
              <div
                ref={settingsRef}
                tabIndex={-1}
                role='dialog'
                aria-modal='true'
                aria-label='Reading preferences'
                className='
                  rm-settings absolute bottom-0 left-0
                  flex max-h-[88dvh] w-full flex-col
                  overflow-hidden rounded-t-[26px]
                  border shadow-2xl outline-none
                  md:bottom-auto md:left-auto md:right-0
                  md:top-0 md:h-full md:max-h-full
                  md:max-w-[420px] md:rounded-none
                '
                style={{
                  backgroundColor: currentTheme.background,
                  borderColor: currentTheme.border,
                  color: currentTheme.foreground,
                }}
              >
                {/* Mobile drag indicator */}
                <div className='flex justify-center pt-3 md:hidden'>
                  <div
                    className='h-1.5 w-10 rounded-full'
                    style={{ backgroundColor: currentTheme.border }}
                  />
                </div>

                {/* Settings header */}
                <div
                  className='flex items-center justify-between gap-3 border-b px-5 py-4 sm:px-6'
                  style={{ borderColor: currentTheme.border }}
                >
                  <div className='flex items-center gap-3'>
                    <div
                      className='flex h-10 w-10 items-center justify-center rounded-xl'
                      style={{
                        backgroundColor: currentTheme.surface,
                        color: currentTheme.accent,
                      }}
                    >
                      <Settings2 size={19} />
                    </div>

                    <div>
                      <h3 className='text-base font-bold'>
                        Reading preferences
                      </h3>

                      <p
                        className='mt-0.5 text-xs'
                        style={{ color: currentTheme.muted }}
                      >
                        Personalize your experience
                      </p>
                    </div>
                  </div>

                  <button
                    type='button'
                    onClick={closeSettings}
                    className={`${controlClass} h-9 w-9`}
                    style={buttonStyle}
                    aria-label='Close preferences'
                  >
                    <X size={17} />
                  </button>
                </div>

                {/* Scrollable settings */}
                <div className='min-h-0 flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6'>
                  {/* Theme */}
                  <section>
                    <div className='rm-section-title'>
                      <Moon size={16} />
                      Background theme
                    </div>

                    <div className='grid grid-cols-5 gap-2'>
                      {THEMES.map((item) => (
                        <button
                          key={item.id}
                          type='button'
                          onClick={() => updateSetting('theme', item.id)}
                          aria-pressed={settings.theme === item.id}
                          className='
                            flex flex-col items-center gap-2
                            rounded-xl p-1.5 transition-all
                            hover:-translate-y-0.5
                          '
                        >
                          <span
                            className='
                              flex h-10 w-10 items-center
                              justify-center rounded-full border-2
                              sm:h-11 sm:w-11
                            '
                            style={{
                              backgroundColor: item.background,
                              borderColor:
                                settings.theme === item.id
                                  ? currentTheme.accent
                                  : item.border,
                              boxShadow:
                                settings.theme === item.id
                                  ? `0 0 0 3px ${currentTheme.accent}40`
                                  : 'none',
                              color: item.foreground,
                            }}
                          >
                            {settings.theme === item.id && <Check size={17} />}
                          </span>

                          <span className='text-[10px] font-medium'>
                            {item.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  </section>

                  {/* Text color */}
                  <section>
                    <div className='rm-section-title'>
                      <Palette size={16} />
                      Text colour
                    </div>

                    <div className='flex flex-wrap gap-2.5'>
                      {TEXT_COLORS.map((item) => (
                        <button
                          key={item.id}
                          type='button'
                          title={item.name}
                          aria-label={`Use ${item.name} text`}
                          aria-pressed={settings.textColor === item.id}
                          onClick={() => updateSetting('textColor', item.id)}
                          className='
                            flex h-9 w-9 items-center
                            justify-center rounded-full border-2
                            transition-transform hover:scale-110
                          '
                          style={{
                            backgroundColor:
                              item.id === 'auto'
                                ? currentTheme.surface
                                : item.color,
                            borderColor:
                              settings.textColor === item.id
                                ? currentTheme.accent
                                : currentTheme.border,
                            color: ['white', 'cream', 'gray'].includes(item.id)
                              ? '#111827'
                              : item.id === 'auto'
                                ? currentTheme.foreground
                                : '#ffffff',
                          }}
                        >
                          {settings.textColor === item.id ? (
                            <Check size={15} />
                          ) : item.id === 'auto' ? (
                            <span className='text-[10px]'>A</span>
                          ) : null}
                        </button>
                      ))}
                    </div>

                    <button
                      type='button'
                      className='mt-2 text-xs underline underline-offset-4'
                      style={{ color: currentTheme.accent }}
                      onClick={() => updateSetting('textColor', 'auto')}
                    >
                      Use automatic contrast
                    </button>
                  </section>

                  {/* Font size */}
                  <section>
                    <div className='rm-section-title'>
                      <Type size={16} />
                      Font size
                    </div>

                    <div className='flex flex-wrap gap-2'>
                      {FONT_SIZES.map((item) => (
                        <button
                          key={item.id}
                          type='button'
                          className={optionClass}
                          style={
                            settings.fontSize === item.id
                              ? selectedStyle
                              : buttonStyle
                          }
                          onClick={() => updateSetting('fontSize', item.id)}
                          aria-pressed={settings.fontSize === item.id}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </section>

                  {/* Font family */}
                  <section>
                    <div className='rm-section-title'>
                      <Type size={16} />
                      Font family
                    </div>

                    <div className='grid grid-cols-2 gap-2'>
                      {FONT_FAMILIES.map((item) => (
                        <button
                          key={item.id}
                          type='button'
                          className={optionClass}
                          style={{
                            ...(settings.fontFamily === item.id
                              ? selectedStyle
                              : buttonStyle),
                            fontFamily: item.value,
                          }}
                          onClick={() => updateSetting('fontFamily', item.id)}
                          aria-pressed={settings.fontFamily === item.id}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </section>

                  {/* Line height */}
                  <section>
                    <div className='rm-section-title'>
                      <AlignJustify size={16} />
                      Line spacing
                    </div>

                    <div className='flex flex-wrap gap-2'>
                      {LINE_HEIGHTS.map((item) => (
                        <button
                          key={item.id}
                          type='button'
                          className={optionClass}
                          style={
                            settings.lineHeight === item.id
                              ? selectedStyle
                              : buttonStyle
                          }
                          onClick={() => updateSetting('lineHeight', item.id)}
                          aria-pressed={settings.lineHeight === item.id}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </section>

                  {/* Paragraph spacing */}
                  <section>
                    <div className='rm-section-title'>
                      <AlignJustify size={16} />
                      Paragraph spacing
                    </div>

                    <div className='flex flex-wrap gap-2'>
                      {PARAGRAPH_SPACING.map((item) => (
                        <button
                          key={item.id}
                          type='button'
                          className={optionClass}
                          style={
                            settings.paragraphSpacing === item.id
                              ? selectedStyle
                              : buttonStyle
                          }
                          onClick={() =>
                            updateSetting('paragraphSpacing', item.id)
                          }
                          aria-pressed={settings.paragraphSpacing === item.id}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </section>

                  {/* Width */}
                  <section>
                    <div className='rm-section-title'>
                      <Columns3 size={16} />
                      Reading width
                    </div>

                    <div className='flex flex-wrap gap-2'>
                      {WIDTHS.map((item) => (
                        <button
                          key={item.id}
                          type='button'
                          className={optionClass}
                          style={
                            settings.readingWidth === item.id
                              ? selectedStyle
                              : buttonStyle
                          }
                          onClick={() => updateSetting('readingWidth', item.id)}
                          aria-pressed={settings.readingWidth === item.id}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </section>

                  {/* Bold */}
                  <section>
                    <div className='rm-section-title'>
                      <Type size={16} />
                      Text weight
                    </div>

                    <button
                      type='button'
                      className={optionClass}
                      style={settings.boldText ? selectedStyle : buttonStyle}
                      onClick={() =>
                        updateSetting('boldText', !settings.boldText)
                      }
                      aria-pressed={settings.boldText}
                    >
                      {settings.boldText ? 'Bold enabled' : 'Enable bold text'}
                    </button>
                  </section>

                  {/* Auto scroll speed */}
                  <section>
                    <div className='rm-section-title'>
                      <Gauge size={16} />
                      Auto-scroll speed
                    </div>

                    <div className='flex flex-wrap gap-2'>
                      {SCROLL_SPEEDS.map((item) => (
                        <button
                          key={item.id}
                          type='button'
                          className={optionClass}
                          style={
                            settings.scrollSpeed === item.id
                              ? selectedStyle
                              : buttonStyle
                          }
                          onClick={() => updateSetting('scrollSpeed', item.id)}
                          aria-pressed={settings.scrollSpeed === item.id}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </section>
                </div>

                {/* Settings footer */}
                <div
                  className='
                    flex shrink-0 items-center gap-3 border-t
                    px-5 pt-4
                    pb-[max(1rem,env(safe-area-inset-bottom))]
                    sm:px-6
                  '
                  style={{ borderColor: currentTheme.border }}
                >
                  <button
                    type='button'
                    onClick={resetSettings}
                    className={`${controlClass} h-11 gap-2 px-4`}
                    style={buttonStyle}
                  >
                    <RotateCcw size={15} />

                    <span className='text-sm font-semibold'>Reset</span>
                  </button>

                  <button
                    type='button'
                    onClick={closeSettings}
                    className={`${controlClass} h-11 flex-1 gap-2 px-4`}
                    style={selectedStyle}
                  >
                    <Check size={17} />

                    <span className='text-sm font-semibold'>Done</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Component styles */}
          <style jsx global>{`
            .rm-root {
              animation: rm-open 240ms ease-out both;
              -webkit-font-smoothing: antialiased;
              -moz-osx-font-smoothing: grayscale;
            }

            @keyframes rm-open {
              from {
                opacity: 0;
                transform: scale(0.985);
              }
              to {
                opacity: 1;
                transform: scale(1);
              }
            }

            @keyframes rm-sheet {
              from {
                opacity: 0;
                transform: translateY(30px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }

            @keyframes rm-panel {
              from {
                opacity: 0;
                transform: translateX(35px);
              }
              to {
                opacity: 1;
                transform: translateX(0);
              }
            }

            @keyframes rm-fade {
              from {
                opacity: 0;
              }
              to {
                opacity: 1;
              }
            }

            .rm-backdrop {
              animation: rm-fade 180ms ease-out both;
            }

            .rm-settings {
              animation: rm-sheet 260ms ease-out both;
            }

            @media (min-width: 768px) {
              .rm-settings {
                animation: rm-panel 240ms ease-out both;
              }
            }

            .rm-icon-button {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              width: 36px;
              height: 40px;
              border-radius: 10px;
              transition:
                opacity 150ms,
                transform 150ms;
            }

            .rm-icon-button:hover {
              opacity: 0.7;
            }

            .rm-icon-button:active {
              transform: scale(0.9);
            }

            .rm-icon-button:disabled {
              opacity: 0.3;
              cursor: not-allowed;
            }

            .rm-section-title {
              display: flex;
              align-items: center;
              gap: 8px;
              margin-bottom: 14px;
              font-size: 12px;
              font-weight: 700;
              letter-spacing: 0.07em;
              text-transform: uppercase;
            }

            .rm-content {
              overflow-wrap: anywhere;
              word-break: normal;
            }

            .rm-content p {
              margin-top: 0;
              margin-bottom: var(--rm-paragraph-gap, 1.25em);
              line-height: inherit;
              color: inherit;
            }

            .rm-content h1,
            .rm-content h2,
            .rm-content h3,
            .rm-content h4,
            .rm-content h5,
            .rm-content h6 {
              color: inherit;
              font-weight: 750;
              line-height: 1.3;
              letter-spacing: -0.025em;
              margin-top: 1.8em;
              margin-bottom: 0.7em;
              scroll-margin-top: 1rem;
            }

            .rm-content h1 {
              font-size: 1.9em;
            }

            .rm-content h2 {
              font-size: 1.55em;
              padding-bottom: 0.35em;
              border-bottom: 1px solid var(--rm-border);
            }

            .rm-content h3 {
              font-size: 1.3em;
            }

            .rm-content h4 {
              font-size: 1.15em;
            }

            .rm-content ul,
            .rm-content ol {
              margin-top: 1em;
              margin-bottom: 1.25em;
              padding-inline-start: 1.6em;
            }

            .rm-content ul {
              list-style-type: disc;
            }

            .rm-content ol {
              list-style-type: decimal;
            }

            .rm-content li {
              margin-block: 0.4em;
              color: inherit;
            }

            .rm-content a {
              color: var(--rm-accent);
              font-weight: 600;
              text-decoration: underline;
              text-underline-offset: 3px;
            }

            .rm-content img,
            .rm-content video {
              display: block;
              max-width: 100%;
              height: auto;
              margin: 1.5em auto;
              border-radius: 16px;
            }

            .rm-content blockquote {
              margin: 1.5em 0;
              padding: 1em 1.25em;
              border-inline-start: 4px solid var(--rm-accent);
              background: var(--rm-surface);
              border-radius: 12px;
              font-style: italic;
              color: inherit;
            }

            .rm-content pre {
              max-width: 100%;
              overflow-x: auto;
              padding: 1.2em;
              margin: 1.5em 0;
              border: 1px solid var(--rm-border);
              border-radius: 14px;
              background: var(--rm-surface);
            }

            .rm-content code {
              border-radius: 5px;
              padding: 0.15em 0.35em;
              background: var(--rm-surface);
              font-size: 0.9em;
            }

            .rm-content pre code {
              padding: 0;
              background: transparent;
            }

            .rm-content table {
              display: block;
              width: 100%;
              max-width: 100%;
              overflow-x: auto;
              border-collapse: collapse;
              margin: 1.5em 0;
            }

            .rm-content th,
            .rm-content td {
              border: 1px solid var(--rm-border);
              padding: 0.75em;
              text-align: start;
            }

            .rm-content th {
              background: var(--rm-surface);
              font-weight: 700;
            }

            .rm-content hr {
              margin: 2em 0;
              border: 0;
              border-top: 1px solid var(--rm-border);
            }

            .rm-content strong,
            .rm-content b {
              font-weight: 750;
              color: inherit;
            }

            .rm-content.rm-bold p,
            .rm-content.rm-bold li {
              font-weight: 600;
            }

            .rm-content[dir='rtl'] {
              letter-spacing: normal;
            }

            @media (max-width: 640px) {
              .rm-content h2 {
                margin-top: 1.5em;
              }

              .rm-content blockquote {
                padding: 0.85em 1em;
              }
            }

            @media (prefers-reduced-motion: reduce) {
              .rm-root,
              .rm-root *,
              .rm-root *::before,
              .rm-root *::after {
                animation-duration: 0.01ms !important;
                transition-duration: 0.01ms !important;
                scroll-behavior: auto !important;
              }
            }
          `}</style>
        </div>
      )}
    </>
  )
}
