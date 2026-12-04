"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="toggle theme"
      title="toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="cursor-pointer flex items-center"
    >
      <MoonIcon className="hover:fill-foreground dark:hidden" size={18} aria-hidden="true" />
      <SunIcon className="hover:fill-foreground hidden dark:block" size={18} aria-hidden="true" />
    </button>
  );
}
