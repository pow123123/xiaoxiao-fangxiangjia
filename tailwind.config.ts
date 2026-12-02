import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'cloud-mint-meadow': '#F3FBF7',
        'storybook-paper-white': '#FFFFFF',
        'soft-mint-mist': '#E5F6EE',
        'mint-meadow-green': '#2EC492',
        'deep-meadow-press': '#1FA67A',
        'sunrise-peach-coral': '#FF8A65',
        'sunrise-peach-press': '#E26A45',
        'sunflower-buttercup': '#FFB830',
        'sunflower-buttercup-press': '#DE9510',
        'twilight-lavender': '#B589F5',
        'twilight-lavender-press': '#9160DB',
        'polaris-sky-blue': '#4DA6FF',
        'polaris-sky-press': '#2884E2',
        'deep-pine-ink': '#1E3A34',
        'soft-sage-slate': '#5C7C74',
        'pastel-border-mint': '#D7EFE3',
        primary: '#006c4d',
        'primary-container': '#2ec492',
        'on-primary-container': '#004b35',
        'secondary-container': '#81f9c7',
        surface: '#f4fbf5',
        'surface-container': '#e8f0e9',
        'surface-container-low': '#eef5ef',
        'on-surface': '#161d19',
        'on-surface-variant': '#3c4a43',
      },
      fontFamily: {
        storybook: [
          '"PingFang SC"',
          '"vivo Sans"',
          '"HarmonyOS Sans SC"',
          '"Noto Sans CJK SC"',
          '"Hiragino Sans GB"',
          '"Microsoft YaHei"',
          'system-ui',
          'sans-serif',
        ],
      },
      boxShadow: {
        storybook: '0 8px 24px rgba(46, 196, 146, 0.11)',
        'storybook-sm': '0 4px 12px rgba(46, 196, 146, 0.08)',
        'sticker-dock': '0 10px 30px rgba(30, 58, 52, 0.12)',
      },
      keyframes: {
        'gentle-bob': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.95)', opacity: '0.75' },
          '70%': { transform: 'scale(1.18)', opacity: '0' },
          '100%': { transform: 'scale(1.18)', opacity: '0' },
        },
        'wiggle-soft': {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-4deg)' },
          '75%': { transform: 'rotate(4deg)' },
        },
        'dash-flow': {
          to: { strokeDashoffset: '-32' },
        },
      },
      animation: {
        'gentle-bob': 'gentle-bob 2.6s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 1.6s cubic-bezier(0.24, 0, 0.38, 1) infinite',
        'wiggle-soft': 'wiggle-soft 0.45s ease-in-out',
        'dash-flow': 'dash-flow 1.2s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
