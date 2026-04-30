/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary:            '#4cd7f6',
        'primary-dim':      '#4cd7f6',
        'primary-fixed':    '#acedff',
        secondary:          '#d2bbff',
        'secondary-dim':    '#d2bbff',
        background:         '#0b1326',
        surface:            '#0b1326',
        'surface-dim':      '#0b1326',
        'surface-bright':   '#31394d',
        'surface-lo':       '#131b2e',
        'surface-lowest':   '#060e20',
        'surface-hi':       '#222a3d',
        'surface-highest':  '#2d3449',
        'surface-container':'#171f33',
        'on-surface':       '#dae2fd',
        'on-surface-var':   '#bcc9cd',
        outline:            '#869397',
        'outline-var':      '#3d494c',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display': ['80px', { lineHeight: '1.05', letterSpacing: '-0.04em', fontWeight: '800' }],
        'h1':      ['64px', { lineHeight: '1.1',  letterSpacing: '-0.04em', fontWeight: '800' }],
        'h2':      ['48px', { lineHeight: '1.2',  letterSpacing: '-0.03em', fontWeight: '700' }],
        'h3':      ['30px', { lineHeight: '1.3',  letterSpacing: '-0.02em', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '1.6',  fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '1.6',  fontWeight: '400' }],
        'label-sm':['12px', { lineHeight: '1',    letterSpacing: '0.05em', fontWeight: '600' }],
      },
      maxWidth: {
        'container': '1280px',
      },
      animation: {
        'float':     'float 6s ease-in-out infinite',
        'float-slow':'float 9s ease-in-out infinite',
        'fade-up':   'fadeUp 0.6s ease both',
        'glow-pulse':'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-16px)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.6' },
          '50%':      { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
