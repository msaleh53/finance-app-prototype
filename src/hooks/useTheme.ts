import { useEffect } from "react"

import { useLocalStorage } from "@/hooks/useLocalStorage"

type Theme = "light" | "dark"

/**
 * Track the active color theme, persist it, and reflect it onto the
 * <html> element's class list so the `.dark` Tailwind variant applies.
 * Defaults to the OS preference on first load.
 */
export function useTheme() {
  const [theme, setTheme] = useLocalStorage<Theme>(
    "spendwise:theme",
    typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light",
  )

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"))

  return { theme, toggleTheme } as const
}
