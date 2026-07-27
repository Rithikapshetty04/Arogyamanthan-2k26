import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')
  const [accessibilityMode, setAccessibilityMode] = useState(false)
  const [largeFontMode, setLargeFontMode] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem('mediverse-theme') || 'light'
    const savedAccessibility = localStorage.getItem('mediverse-accessibility') === 'true'
    const savedLargeFont = localStorage.getItem('mediverse-large-font') === 'true'
    setTheme(savedTheme)
    setAccessibilityMode(savedAccessibility)
    setLargeFontMode(savedLargeFont)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.classList.toggle('accessibility-mode', accessibilityMode)
    document.documentElement.classList.toggle('large-font', largeFontMode)
    document.body.classList.toggle('bg-slate-950', theme === 'dark')
    document.body.classList.toggle('text-slate-50', theme === 'dark')
    localStorage.setItem('mediverse-theme', theme)
    localStorage.setItem('mediverse-accessibility', String(accessibilityMode))
    localStorage.setItem('mediverse-large-font', String(largeFontMode))
  }, [theme, accessibilityMode, largeFontMode])

  const value = useMemo(() => ({
    theme,
    setTheme,
    accessibilityMode,
    setAccessibilityMode,
    largeFontMode,
    setLargeFontMode,
  }), [theme, accessibilityMode, largeFontMode])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return useContext(ThemeContext)
}
