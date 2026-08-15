/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        discord: {
          base: '#1e1f22',
          panel: '#2b2d31',
          panel2: '#313338',
          elevated: '#383a40',
          blurple: '#5865f2',
          green: '#57f287',
          yellow: '#fee75c',
          red: '#ed4245',
          fuchsia: '#eb459e',
          muted: '#949ba4',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 45px -10px rgba(88, 101, 242, 0.5)',
        'glow-green': '0 0 45px -10px rgba(87, 242, 135, 0.4)',
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'spin-slow': 'spin 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
      },
    },
  },
  plugins: [],
};
