module.exports = {
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
  ],
  plugins: [require('daisyui')],
  daisyui: {
    themes: ['light', 'dark'],
  },
}