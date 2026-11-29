/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Theme-aware brand palette: RGB channels from globals.css, so the
        // same class works in light and dark and takes opacity modifiers.
        landing: {
          ink: 'rgb(var(--c-ink) / <alpha-value>)',
          ink2: 'rgb(var(--c-ink2) / <alpha-value>)',
          ink3: 'rgb(var(--c-ink3) / <alpha-value>)',
          bone: 'rgb(var(--c-bone) / <alpha-value>)',
          bone2: 'rgb(var(--c-bone2) / <alpha-value>)',
          mint: 'rgb(var(--c-mint) / <alpha-value>)',
          emerald: 'rgb(var(--c-emerald) / <alpha-value>)',
          text: '#050807',
          darkText: '#050807',
        },
        line: 'rgb(var(--c-line) / <alpha-value>)',
        // The logo navy as a scale. The calculator and the chat assistant were
        // written against `brand-*` classes that had no palette behind them, so
        // their dark panels and selected states rendered as nothing.
        brand: {
          50: '#eef4fb',
          100: '#d9e6f5',
          200: '#b4cbe8',
          300: '#8fb0db',
          400: '#5f8bc6',
          500: '#3e6aa8',
          600: '#2b5288',
          700: '#1f3f6c',
          800: '#173052',
          900: '#10233d',
          950: '#0a1628',
        },
        /* Semantic aliases. Every one resolves through a channel variable, and
           those are redefined by the theme AND by each surface (.band-ink,
           .surface-bone, .theme-dark), so a `text-ink` sits correctly on a
           dark plate inside a light page and flips with the theme everywhere
           else. Prefer these over any literal colour in markup. */
        ink: 'rgb(var(--c-bone) / <alpha-value>)',
        'ink-soft': 'rgb(var(--c-soft) / <alpha-value>)',
        canvas: 'rgb(var(--c-ink) / <alpha-value>)',
        surface: 'rgb(var(--c-ink2) / <alpha-value>)',
        'surface-2': 'rgb(var(--c-ink3) / <alpha-value>)',
        accent: 'rgb(var(--c-mint) / <alpha-value>)',
        'accent-deep': 'rgb(var(--c-accent-deep) / <alpha-value>)',
        bone: 'rgb(var(--c-bone) / <alpha-value>)',
      },
      fontFamily: {
        latex: ['var(--font-latex)', '"Latin Modern Roman"', '"Computer Modern"', '"TeX Gyre Termes"', 'Georgia', 'serif'],
        editorial: ['var(--font-latex)', '"Latin Modern Roman"', '"Computer Modern"', '"TeX Gyre Termes"', 'Georgia', 'serif'],
        sans: ['var(--font-latex)', '"Latin Modern Roman"', '"Computer Modern"', '"TeX Gyre Termes"', 'Georgia', 'serif'],
        serif: ['var(--font-latex)', '"Latin Modern Roman"', '"Computer Modern"', '"TeX Gyre Termes"', 'Georgia', 'serif'],
        plex: ['var(--font-sans)', '"IBM Plex Sans Ext"', '-apple-system', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      borderRadius: {
        'xl': '0.875rem',
        '2xl': '1.125rem',
        '3xl': '1.375rem',
      },
      boxShadow: {
        'mint-glow': '0 0 35px -5px rgba(98, 196, 172, 0.25)',
        'emerald-glow': '0 0 25px -4px rgba(63, 154, 135, 0.25)',
        'card': '0 4px 24px -2px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.06)',
      },
    },
  },
  plugins: [],
};
