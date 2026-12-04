import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

const ThemeToggle = () => {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="
      p-2
      rounded-lg
      hover:bg-gray-100
      dark:hover:bg-gray-700
      transition
      "
    >
      {darkMode ? (
        <Sun
          size={22}
          className="text-yellow-400"
        />
      ) : (
        <Moon
          size={22}
          className="text-gray-700"
        />
      )}
    </button>
  );
};

export default ThemeToggle;