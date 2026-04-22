/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 品牌主色
        primary: '#2563EB',
        // 行情色
        'market-up': '#EF4444',
        'market-down': '#10B981',
        // 背景色
        'app-bg': '#F8FAFC',
        // 文字色
        'text-primary': '#0F172A',
        'text-secondary': '#334155',
        'text-tertiary': '#64748B',
        'text-quaternary': '#94A3B8',
      },
    },
  },
  plugins: [],
}
