import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/cn";
import { THEME_STORAGE_KEY } from "@/lib/storage";

export function ThemeToggle({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line bg-surface text-ink",
        className,
      )}
      aria-label="Switch color theme"
      onClick={() => {
        const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        document.documentElement.dataset.theme = next;
        try {
          localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch {
          /* the theme still applies for this view */
        }
      }}
    >
      <Sun className="theme-sun size-5" aria-hidden="true" />
      <Moon className="theme-moon size-5" aria-hidden="true" />
    </button>
  );
}
