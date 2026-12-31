import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Search,
  ShieldCheck,
  FileCheck2,
  BarChart3,
  HelpCircle,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  BookOpen,
  Download,
  Sparkles,
} from 'lucide-react'

import ResultSearchPage from '@/components/ResultCard'

export const metadata: Metadata = {
  title: 'Search Your Result',
  description:
    'Check your AJK Board SSC Part 2 Result 2026 online by roll number. View marks, subjects, percentage, result status and download or print your result card.',
  keywords: [
    'AJK SSC Part 2 Result 2026',
    'AJK Board Result 2026',
    'AJK Matric Result 2026',
    'SSC Part 2 Result 2026',
    'AJKBISE Result',
    'AJK Board Matric Result',
    '10th class result 2026',
    'AJK result by roll number',
    'AJK SSC result',
  ],
  alternates: {
    canonical: '/result',
  },
  openGraph: {
    title: 'Search Your Result',
    description:
      'Search and view your AJK SSC Part 2 result online using your roll number.',
    type: 'website',
    url: '/result',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AJK SSC Part 2 Result 2026 – Check Result by Roll Number',
    description:
      'Check AJK Board SSC Part 2 Result 2026 online by roll number.',
  },
}

const features = [
  {
    icon: Search,
    title: 'Search by Roll Number',
    description:
      'Enter your examination roll number to quickly retrieve your result.',
  },
  {
    icon: FileCheck2,
    title: 'Detailed Marks',
    description:
      'View subject-wise marks, totals, percentage and result status.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Result Lookup',
    description:
      'Results are retrieved through the configured examination result service.',
  },
  {
    icon: Download,
    title: 'Print & Save',
    description:
      'Print your result card or save a digital copy for your records.',
  },
]

const faqs = [
  {
    question: 'How can I check my AJK SSC Part 2 result?',
    answer:
      'Enter your roll number in the result search box above and select Search Result. If a result is available, your student information and marks will be displayed.',
  },
  {
    question: 'What information is shown on the result card?',
    answer:
      'The result card can display the candidate name, father name, roll number, registration number, group, institution, subject-wise marks, total marks, percentage and result status.',
  },
  {
    question: 'Can I print my result?',
    answer:
      'Yes. After your result appears, use the Print Result button to print the result card from your browser.',
  },
  {
    question: 'What should I do if my roll number is not found?',
    answer:
      'First check that you entered the roll number correctly. If the issue continues, use the contact/support option to report the problem.',
  },
]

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

export default function ResultsPage() {
  return (
    <main className='min-h-screen bg-bgPrimary text-katen-navy antialiased'>
      <section className='relative overflow-hidden border-b border-katen-border bg-white'>
        <div className='h-1.5 w-full bg-katen-gradient' />

        <div className='mx-auto max-w-[1180px] px-4 pb-20 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16'>
          <div className='mx-auto max-w-3xl text-center'>
            <div className='inline-flex items-center gap-2 rounded-full bg-katen-surface px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-katen-primary ring-1 ring-katen-border'>
              <ShieldCheck className='h-4 w-4' />
              AJK Board Result Portal
            </div>

            <h1 className='mt-5 text-4xl font-extrabold tracking-tight text-katen-navy sm:text-5xl lg:text-6xl'>
              Mirpur Board Result{' '}
              <span className='bg-katen-gradient bg-clip-text text-transparent'>
                2026
              </span>
            </h1>
            <WaveAccent centered />

            <p className='mx-auto mt-5 max-w-2xl text-sm leading-7 text-katen-body sm:text-base'>
              Check your result online using your roll number. View detailed
              subject marks, total marks, percentage and result status in one
              place.
            </p>

            <div className='mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row'>
              <a
                href='#result-search'
                className='inline-flex items-center justify-center gap-2 rounded-full bg-katen-gradient px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.18em] text-white shadow-katen-btn transition-all duration-200 hover:-translate-y-0.5 hover:bg-katen-gradient-hover active:scale-95'
              >
                <Search className='h-4 w-4' />
                Check My Result
              </a>

              <Link
                href='/contact'
                className='inline-flex items-center justify-center gap-2 rounded-full border border-katen-border bg-white px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.18em] text-katen-navy shadow-katen-card transition-all duration-200 hover:-translate-y-0.5 hover:border-katen-primary/40 hover:bg-katen-surface hover:text-katen-primary'
              >
                Need Help
                <ArrowRight className='h-4 w-4' />
              </Link>
            </div>
          </div>

          <div className='mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3'>
            <div className='rounded-2xl border border-katen-border bg-bgPrimary p-5 text-center shadow-katen-card transition-colors hover:bg-katen-surface/70'>
              <div className='mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-white text-katen-primary ring-1 ring-katen-border'>
                <GraduationCap className='h-5 w-5' />
              </div>
              <p className='mt-3 text-sm font-extrabold text-katen-navy'>
                Result
              </p>
              <p className='mt-1 text-xs text-katen-body'>Annual Examination</p>
            </div>

            <div className='rounded-2xl border border-katen-border bg-bgPrimary p-5 text-center shadow-katen-card transition-colors hover:bg-katen-surface/70'>
              <div className='mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-white text-katen-primary ring-1 ring-katen-border'>
                <FileCheck2 className='h-5 w-5' />
              </div>
              <p className='mt-3 text-sm font-extrabold text-katen-navy'>
                Detailed Marks
              </p>
              <p className='mt-1 text-xs text-katen-body'>
                Subject-wise breakdown
              </p>
            </div>

            <div className='rounded-2xl border border-katen-border bg-bgPrimary p-5 text-center shadow-katen-card transition-colors hover:bg-katen-surface/70'>
              <div className='mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-white text-katen-primary ring-1 ring-katen-border'>
                <BarChart3 className='h-5 w-5' />
              </div>
              <p className='mt-3 text-sm font-extrabold text-katen-navy'>
                Performance
              </p>
              <p className='mt-1 text-xs text-katen-body'>
                Percentage &amp; overview
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id='result-search'
        className='relative z-10 mx-auto -mt-10 max-w-[1180px] px-4 sm:px-6 lg:px-8'
      >
        <div className='overflow-hidden rounded-3xl border border-katen-border bg-white shadow-katen-card'>
          <ResultSearchPage />
        </div>
      </section>

      <section className='py-16 sm:py-20'>
        <div className='mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8'>
          <div className='mx-auto max-w-2xl text-center'>
            <span className='inline-flex items-center gap-1.5 rounded-full bg-katen-surface px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.22em] text-katen-primary'>
              <Sparkles className='h-3.5 w-3.5' />
              Everything you need
            </span>

            <h2 className='mt-3 text-3xl font-extrabold tracking-tight text-katen-navy sm:text-4xl'>
              A simple way to view your result
            </h2>
            <WaveAccent centered />

            <p className='mt-4 text-sm leading-7 text-katen-body sm:text-base'>
              Search your result and get the important examination information
              in a clean, mobile-friendly result card.
            </p>
          </div>

          <div className='mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <div
                  key={feature.title}
                  className='group rounded-2xl border border-katen-border bg-white p-6 shadow-katen-card transition-all duration-200 hover:-translate-y-1 hover:border-katen-primary/40'
                >
                  <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-katen-surface text-katen-primary transition-colors duration-200 group-hover:bg-katen-gradient group-hover:text-white'>
                    <Icon className='h-5 w-5' />
                  </div>

                  <h3 className='mt-5 text-base font-extrabold text-katen-navy'>
                    {feature.title}
                  </h3>

                  <p className='mt-2 text-sm leading-6 text-katen-body'>
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className='border-y border-katen-border bg-white py-16 sm:py-20'>
        <div className='mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8'>
          <div className='grid items-center gap-12 lg:grid-cols-2'>
            <div>
              <span className='inline-flex rounded-full bg-katen-surface px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.22em] text-katen-primary'>
                How it works
              </span>

              <h2 className='mt-3 text-3xl font-extrabold tracking-tight text-katen-navy sm:text-4xl'>
                Check your result in three steps
              </h2>
              <WaveAccent />

              <p className='mt-4 text-sm leading-7 text-katen-body sm:text-base'>
                You do not need to navigate through multiple pages. Enter your
                roll number, search for the result and review the marks
                displayed on your result card.
              </p>

              <div className='mt-8 space-y-5'>
                {[
                  {
                    number: '01',
                    title: 'Enter your roll number',
                    description:
                      'Use the roll number issued for your examination.',
                  },
                  {
                    number: '02',
                    title: 'Search your result',
                    description:
                      'Select Search Result and wait while the result service responds.',
                  },
                  {
                    number: '03',
                    title: 'Review your marks',
                    description:
                      'View your subject marks, total, percentage and result status.',
                  },
                ].map((step) => (
                  <div
                    key={step.number}
                    className='flex gap-4 rounded-2xl border border-katen-border bg-bgPrimary p-4'
                  >
                    <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-katen-gradient text-xs font-extrabold text-white shadow-katen-btn'>
                      {step.number}
                    </div>

                    <div>
                      <h3 className='font-extrabold text-katen-navy'>
                        {step.title}
                      </h3>

                      <p className='mt-1 text-sm leading-6 text-katen-body'>
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className='overflow-hidden rounded-3xl border border-katen-border bg-katen-surface p-5 shadow-katen-card sm:p-7'>
              <div className='overflow-hidden rounded-2xl border border-katen-border bg-white shadow-katen-card'>
                <div className='h-1.5 w-full bg-katen-gradient' />
                <div className='p-6 text-katen-navy'>
                  <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-3'>
                      <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-katen-gradient text-white shadow-katen-btn'>
                        <GraduationCap className='h-5 w-5' />
                      </div>

                      <div>
                        <p className='text-sm font-extrabold'>Result Card</p>
                        <p className='text-xs text-katen-body'>SSC Part-II</p>
                      </div>
                    </div>

                    <CheckCircle2 className='h-6 w-6 text-katen-primary' />
                  </div>

                  <div className='mt-6 grid grid-cols-2 gap-3'>
                    <div className='rounded-xl border border-katen-border bg-bgPrimary p-4'>
                      <p className='text-[10px] font-bold uppercase tracking-wider text-katen-body'>
                        Candidate
                      </p>
                      <div className='mt-2 h-3 w-3/4 rounded-full bg-katen-surface' />
                    </div>

                    <div className='rounded-xl border border-katen-border bg-bgPrimary p-4'>
                      <p className='text-[10px] font-bold uppercase tracking-wider text-katen-body'>
                        Roll Number
                      </p>
                      <div className='mt-2 h-3 w-2/3 rounded-full bg-katen-surface' />
                    </div>
                  </div>

                  <div className='mt-3 rounded-xl border border-katen-border bg-katen-surface/70 p-4'>
                    <div className='flex items-end justify-between'>
                      <div>
                        <p className='text-[10px] font-bold uppercase tracking-wider text-katen-body'>
                          Percentage
                        </p>
                        <p className='mt-1 text-3xl font-extrabold text-katen-navy'>
                          85.40%
                        </p>
                      </div>

                      <BarChart3 className='h-8 w-8 text-katen-primary' />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='py-16 sm:py-20'>
        <div className='mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8'>
          <div className='mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-katen-surface text-katen-primary ring-1 ring-katen-border'>
            <BookOpen className='h-6 w-6' />
          </div>

          <h2 className='mt-5 text-3xl font-extrabold tracking-tight text-katen-navy sm:text-4xl'>
            About the AJK Result Portal
          </h2>
          <WaveAccent centered />

          <p className='mt-5 text-sm leading-7 text-katen-body sm:text-base'>
            This result page provides a convenient interface for students to
            search examination results using their roll number. Depending on the
            configured result source, the result card can display candidate
            information, subject marks, total marks, percentage and result
            status.
          </p>

          <div className='mt-8 flex flex-wrap justify-center gap-2.5'>
            {[
              'Roll Number Search',
              'Subject Marks',
              'Total Marks',
              'Percentage',
              'Print Result',
              'Result Status',
            ].map((item) => (
              <span
                key={item}
                className='inline-flex items-center gap-2 rounded-full border border-katen-border bg-white px-4 py-2 text-xs font-bold text-katen-navy shadow-katen-card'
              >
                <CheckCircle2 className='h-3.5 w-3.5 text-katen-primary' />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className='border-t border-katen-border bg-white py-16 sm:py-20'>
        <div className='mx-auto max-w-4xl px-4 sm:px-6 lg:px-8'>
          <div className='text-center'>
            <span className='inline-flex rounded-full bg-katen-surface px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.22em] text-katen-primary'>
              Frequently asked questions
            </span>

            <h2 className='mt-3 text-3xl font-extrabold tracking-tight text-katen-navy sm:text-4xl'>
              Result Search FAQ
            </h2>
            <WaveAccent centered />
          </div>

          <div className='mt-10 space-y-3.5'>
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className='group rounded-2xl border border-katen-border bg-bgPrimary p-5 transition-colors open:bg-white open:shadow-katen-card'
              >
                <summary className='flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-katen-navy'>
                  <span>{faq.question}</span>

                  <HelpCircle className='h-5 w-5 shrink-0 text-katen-primary transition-transform duration-200 group-open:rotate-12' />
                </summary>

                <p className='mt-4 border-t border-katen-border pt-4 text-sm leading-7 text-katen-body'>
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className='border-t border-katen-border bg-katen-surface/70 py-16 sm:py-20'>
        <div className='mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8'>
          <div className='mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-katen-gradient text-white shadow-katen-btn'>
            <GraduationCap className='h-7 w-7' />
          </div>

          <h2 className='mt-5 text-3xl font-extrabold tracking-tight text-katen-navy sm:text-4xl'>
            Ready to check your result?
          </h2>

          <p className='mx-auto mt-3 max-w-xl text-sm leading-7 text-katen-body'>
            Enter your roll number above and view the result available from the
            configured examination result service.
          </p>

          <a
            href='#result-search'
            className='mt-7 inline-flex items-center gap-2 rounded-full bg-katen-gradient px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.18em] text-white shadow-katen-btn transition-all duration-200 hover:-translate-y-0.5 hover:bg-katen-gradient-hover active:scale-95'
          >
            <Search className='h-4 w-4' />
            Search Result
          </a>
        </div>
      </section>
    </main>
  )
}
