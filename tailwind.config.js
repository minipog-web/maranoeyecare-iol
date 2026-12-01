/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  darkMode: 'class',
  theme: {
    container: {
      center: true,
      padding: '1rem',
    },
    extend: {
      colors: {
        background: 'rgb(var(--background-tw) / <alpha-value>)',
        foreground: 'rgb(var(--foreground-tw) / <alpha-value>)',
        primary: {
          DEFAULT: 'rgb(var(--primary-tw) / <alpha-value>)',
          foreground: 'rgb(var(--primary-foreground-tw) / <alpha-value>)',
        },
        secondary: {
          DEFAULT: 'rgb(var(--secondary-tw) / <alpha-value>)',
          foreground: 'rgb(var(--secondary-foreground-tw) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'rgb(var(--accent-tw) / <alpha-value>)',
          foreground: 'rgb(var(--accent-foreground-tw) / <alpha-value>)',
        },
        muted: {
          DEFAULT: 'rgb(var(--muted-tw) / <alpha-value>)',
          foreground: 'rgb(var(--muted-foreground-tw) / <alpha-value>)',
        },
        card: {
          DEFAULT: 'rgb(var(--card-tw) / <alpha-value>)',
          foreground: 'rgb(var(--card-foreground-tw) / <alpha-value>)',
        },
        border: {
          DEFAULT: 'rgb(var(--border-tw) / <alpha-value>)',
          bright: 'rgb(var(--border-bright-tw) / <alpha-value>)',
        },
        input: 'rgb(var(--input-tw) / <alpha-value>)',
        ring: 'rgb(var(--ring-tw) / <alpha-value>)',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        '4xl': '2rem',
        '5xl': '2.5rem',
        arch: '10rem',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'sans-serif'],
        display: ['var(--font-fraunces)', 'serif'],
      },
      screens: {
        xs: '375px',
      },
      fontSize: {
        '8xl': ['6rem', { lineHeight: '1' }],
        '9xl': ['8rem', { lineHeight: '1' }],
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
