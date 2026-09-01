"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button
        variant="ghost"
        size="icon"
        data-preview-static="Theme toggle placeholder button"
        className="rounded-full w-9 h-9 opacity-80"
        aria-label="Toggle theme"
      >
        <span className="w-4 h-4 rounded-full bg-muted/60 animate-pulse" />
      </Button>
    );
  }

  const isDark = resolvedTheme === "dark" || theme === "dark";

  return (
    <Button
      variant="ghost"
      size="icon"
      data-preview-static="Theme toggle button"
      className="rounded-full w-9 h-9 hover:bg-accent/40 text-foreground/80 hover:text-primary transition-all duration-200"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-amber-300 rotate-0 scale-100 transition-all duration-300" />
      ) : (
        <Moon className="w-4 h-4 text-stone-700 rotate-0 scale-100 transition-all duration-300" />
      )}
    </Button>
  );
}
