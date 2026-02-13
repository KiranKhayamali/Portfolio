import { createContext, useState, useEffect } from "react";

type Theme = "light" | "dark";

type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
};

export const ThemeContext = createContext<ThemeContextType | null>(null);

type ThemeProviderProps = {
  children: React.ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
    const [theme, setTheme] = useState<Theme>(() => {
        const savedTheme = localStorage.getItem("theme") as Theme | null;
        return savedTheme || "dark";
    })

    useEffect(() => {
        // Add transition class
        document.body.classList.add("theme-transition");

        // Remove old theme classes
        document.body.classList.remove("light", "dark");

        // Add new theme class
        document.body.classList.add(theme);
        localStorage.setItem("theme", theme);

        // Remove transition class after animation
        const timeout = setTimeout(() => {
        document.body.classList.remove("theme-transition");
        }, 400);
        return () => clearTimeout(timeout);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => (prev === "dark" ? "light" : "dark"));
    }

    return (
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}

