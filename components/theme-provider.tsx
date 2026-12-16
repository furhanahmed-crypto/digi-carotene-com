"use client"

import * as React from "react"

type Theme = "light" | "dark"

type ThemeContextValue = {
  theme: Theme
  resolvedTheme: Theme
  setTheme: (theme: Theme) => void
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null)
const STORAGE_KEY = "theme"
const COOKIE_KEY = "theme"

function applyTheme(resolved: Theme) {
  const root = document.documentElement
  root.classList.remove("light", "dark")
  root.classList.add(resolved)
  root.style.colorScheme = resolved

  const themeColor = resolved === "dark" ? "#0F0F10" : "#FAFAF8"
  const themeColorMeta = document.querySelector('meta[name="theme-color"]')
  if (themeColorMeta) {
    themeColorMeta.setAttribute("content", themeColor)
  }

  document.cookie = `${COOKIE_KEY}=${resolved}; path=/; max-age=31536000; SameSite=Lax`
}

function clearStoredDarkTheme() {
  try {
    if (localStorage.getItem(STORAGE_KEY) !== "light") {
      localStorage.setItem(STORAGE_KEY, "light")
    }
  } catch {
    /* private mode / blocked storage */
  }
}

type ThemeProviderProps = {
  children: React.ReactNode
  attribute?: string
  defaultTheme?: Theme
  initialTheme?: Theme
  enableSystem?: boolean
  disableTransitionOnChange?: boolean
}

function ThemeProvider({
  children,
  defaultTheme = "light",
  initialTheme,
}: ThemeProviderProps) {
  const [theme, setThemeState] = React.useState<Theme>(
    initialTheme ?? defaultTheme
  )

  const setTheme = React.useCallback((next: Theme) => {
    localStorage.setItem(STORAGE_KEY, next)
    setThemeState(next)
    applyTheme(next)
  }, [])

  // Site is light-only (Dec 2026). Reset any stored dark choice from the old toggle.
  React.useEffect(() => {
    clearStoredDarkTheme()
    applyTheme("light")
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme: theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

function useTheme() {
  const context = React.useContext(ThemeContext)

  if (!context) {
    return {
      theme: "light" as const,
      resolvedTheme: "light" as const,
      setTheme: () => {},
    }
  }

  return context
}

export { ThemeProvider, useTheme }
