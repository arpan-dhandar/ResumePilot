import { useEffect, useState } from "react"

const STORAGE_KEY = "resumepilot-theme"

const getInitialTheme = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (saved === "light" || saved === "dark") return saved
    } catch {
        // Storage can be blocked; fall back to the default theme
    }
    return "dark"
}

const ThemeToggle = ({ className = "" }) => {

    const [ theme, setTheme ] = useState(getInitialTheme)
    const isDark = theme === "dark"

    useEffect(() => {
        document.documentElement.dataset.theme = theme
        document.documentElement.style.colorScheme = theme

        try {
            localStorage.setItem(STORAGE_KEY, theme)
        } catch {
            // The theme still applies for this visit
        }
    }, [ theme ])

    return (
        <button
            type="button"
            className={className}
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            style={{
                width: 44,
                height: 44,
                display: "grid",
                placeItems: "center",
                borderRadius: "50%",
                border: "1px solid rgba(128, 128, 128, 0.35)",
                background: isDark ? "#161b22" : "#ffffff",
                color: isDark ? "#e6edf3" : "#111111",
                boxShadow: "0 6px 18px rgba(0, 0, 0, 0.25)",
                cursor: "pointer"
            }}
        >
            <span
                aria-hidden="true"
                style={{
                    fontSize: 20,
                    lineHeight: 1,
                    transform: isDark ? "rotate(0deg)" : "rotate(360deg)",
                    transition: "transform 0.5s ease"
                }}
            >
                {isDark ? "☾" : "☀"}
            </span>
        </button>
    )
}

export default ThemeToggle