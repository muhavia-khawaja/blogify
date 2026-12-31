import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui'],
        serif: ['var(--font-serif)', 'ui-serif', 'Georgia'],
      },
      colors: {
        bgPrimary: '#F9FAF7',
        katen: {
          primary: '#15803D',
          secondary: '#22C55E',
          navy: '#1F2A24',
          body: '#52635A',
          border: '#DCE5DE',
          surface: '#EEF5F0',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'katen-gradient': 'linear-gradient(to right, #15803D 0%, #22C55E 100%)',
        'katen-gradient-hover':
          'linear-gradient(to right, #22C55E 0%, #15803D 100%)',
      },
      boxShadow: {
        'katen-card': '0px 8px 20px rgba(31, 42, 36, 0.08)',
        'katen-btn': '0px 2px 4px rgba(21, 128, 61, 0.3)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography'), require('daisyui')],
  daisyui: {
    themes: [
      {
        katen: {
          primary: '#15803D',
          'primary-content': '#FFFFFF',
          secondary: '#22C55E',
          'secondary-content': '#FFFFFF',
          accent: '#1F2A24',
          'accent-content': '#F9FAF7',
          neutral: '#1F2A24',
          'neutral-content': '#F9FAF7',
          'base-100': '#F9FAF7',
          'base-200': '#EEF5F0',
          'base-300': '#DCE5DE',
          'base-content': '#1F2A24',
          info: '#0284C7',
          success: '#15803D',
          warning: '#D97706',
          error: '#DC2626',
          '--rounded-box': '0.625rem',
          '--rounded-btn': '9999px',
          '--rounded-badge': '9999px',
        },
      },
      {
        'katen-dark': {
          primary: '#15803D',
          'primary-content': '#FFFFFF',
          secondary: '#22C55E',
          'secondary-content': '#0F1713',
          accent: '#E6EFE9',
          'accent-content': '#0F1713',
          neutral: '#18241E',
          'neutral-content': '#E6EFE9',
          'base-100': '#0F1713',
          'base-200': '#18241E',
          'base-300': '#293B32',
          'base-content': '#E6EFE9',
          info: '#38BDF8',
          success: '#22C55E',
          warning: '#F59E0B',
          error: '#EF4444',
          '--rounded-box': '0.625rem',
          '--rounded-btn': '9999px',
          '--rounded-badge': '9999px',
        },
      },
    ],
  },
}

export default config
