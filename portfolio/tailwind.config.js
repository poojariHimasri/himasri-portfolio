const c = (v) => `rgb(var(--${v}) / <alpha-value>)`
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { bg: c('bg'), fg: c('fg'), mute: c('mute'), card: c('card'), line: c('line'), blue: c('blue'), violet: c('violet') },
    fontFamily: { sans: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'] } } },
  plugins: [],
}
