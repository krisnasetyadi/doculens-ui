"use client"

import { Moon, Sun } from "lucide-react"
import { useEffect, useState } from "react"
import { IconButton } from "@/components/icon-button";
import { cn } from "@/lib/utils"

const SHOWN_IN_LIGHT = "rotate-0 scale-100 dark:-rotate-90 dark:scale-0"
const SHOWN_IN_DARK = "rotate-90 scale-0 dark:rotate-0 dark:scale-100"

/** How long the colours take to change over; the transition itself is in app/public-theme.css. */
const FADE_MS = 260

export function ThemeToggle({
  glyph = "current",
  className,
}: {
  /** The icon stands for the theme that is on, or (public pages) for the one the button turns on. */
  glyph?: "current" | "next"
  className?: string
}) {
  const [theme, setTheme] = useState<"light" | "dark">("dark")

  useEffect(() => {
    const root = document.documentElement
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    const initialTheme = savedTheme || (prefersDark ? "dark" : "light")

    setTheme(initialTheme)
    root.classList.toggle("dark", initialTheme === "dark")
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light"
    setTheme(newTheme)
    const root = document.documentElement
    root.classList.add("theme-fade")
    window.setTimeout(() => root.classList.remove("theme-fade"), FADE_MS)
    root.classList.toggle("dark", newTheme === "dark")
    localStorage.setItem("theme", newTheme)
  }

  return (
    <IconButton label="Toggle theme" className={className} onClick={toggleTheme}>
      <Sun className={cn("h-5 w-5 transition-all", glyph === "current" ? SHOWN_IN_LIGHT : SHOWN_IN_DARK)} />
      <Moon className={cn("absolute h-5 w-5 transition-all", glyph === "current" ? SHOWN_IN_DARK : SHOWN_IN_LIGHT)} />
      <span className="sr-only">Toggle theme</span>
    </IconButton>
  )
}
