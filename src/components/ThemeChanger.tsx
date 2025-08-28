
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import {Moon, Sun} from "lucide-react"

export default function ThemeChanger() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
    >
     {theme === "light" ? <Moon/> : <Sun/>}
    </button>
  );
}
