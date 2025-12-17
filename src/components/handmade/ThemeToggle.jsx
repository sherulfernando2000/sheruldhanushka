import { useEffect, useState } from "react";

export default function ThemeToggle() {
  // 1. Initialize state from local storage or default to 'dark' since your site is dark-first
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  useEffect(() => {
    // 2. Apply the 'dark' class to the HTML tag based on state
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    // 3. Save preference
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-4 right-4 p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 transition-colors z-50"
    >
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
}