import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        gold: {
          50:  '#fdf9f0',
          100: '#f8edce',
          200: '#f0d899',
          300: '#e4bc5e',
          400: '#d4a035',
          500: '#c9a96e',
          600: '#b8935a',
          700: '#8b6914',
          800: '#6b500f',
          900: '#4a380a',
        },
        cream: {
          50:  '#fefefe',
          100: '#faf8f3',
          200: '#f5f0e4',
          300: '#ede4ce',
          400: '#e0d4b4',
        },
        charcoal: {
          400: '#a8947c',
          500: '#7a6a52',
          600: '#574639',
          700: '#3d3128',
          800: '#2c2416',
          900: '#1e1810',
        },
        blush: {
          300: '#f2d5cb',
          400: '#e8c4b8',
          500: '#d4a090',
          600: '#b87864',
        },
        sage: {
          300: '#c8d4bf',
          400: '#a8b89a',
          500: '#849a74',
          600: '#627856',
        },
      },
      backgroundImage: {
        'gradient-hero': 'linear-gradient(160deg, #faf8f3 0%, #fdf9f0 40%, #f2d5cb 100%)',
        'gradient-gold': 'linear-gradient(135deg, #c9a96e, #8b6914)',
      },
      boxShadow: {
        'gold': '0 4px 20px rgba(201, 169, 110, 0.25)',
        'card': '0 4px 16px rgba(44, 36, 22, 0.08)',
        'xl-warm': '0 16px 48px rgba(44, 36, 22, 0.16)',
      },
      borderRadius: {
        'xl': '20px',
        '2xl': '32px',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.5s ease-out both',
        'shimmer': 'shimmer 1.5s infinite',
        'float': 'float 3s ease-in-out infinite',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(201, 169, 110, 0.4)' },
          '50%': { boxShadow: '0 0 0 10px rgba(201, 169, 110, 0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
