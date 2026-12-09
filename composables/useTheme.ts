export const useTheme = () => {
  const theme = useState<string>('theme', () => 'light')

  const apply = (value: string) => {
    theme.value = value
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', value)
    }
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('theme', value)
    }
  }

  const init = () => {
    if (typeof window === 'undefined') return
    const saved = localStorage.getItem('theme')
    if (saved) {
      apply(saved)
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      apply(prefersDark ? 'dark' : 'light')
    }
  }

  const toggle = () => {
    apply(theme.value === 'dark' ? 'light' : 'dark')
  }

  return { theme, init, toggle }
}