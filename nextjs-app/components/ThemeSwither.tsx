"use client"
import { useTheme } from "next-themes";

const ThemeSwither = () => {
  const {theme, setTheme} = useTheme()
  return (
    <div onClick={() => setTheme(theme === "light" ? "dark": "light")} className="border border-blue-500 bg-emerald-300">mode</div>
  )
}

export default ThemeSwither
