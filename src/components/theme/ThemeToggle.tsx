import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { cn } from "@/lib/utils";

export const ThemeToggle = ({ className }: { className?: string }) => {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className={cn(
        "relative grid h-9 w-9 place-items-center rounded-md border border-border bg-card hover:bg-muted transition-colors",
        className,
      )}
    >
      <Sun className={cn("h-4 w-4 transition-all", theme === "dark" ? "scale-0 -rotate-90 absolute" : "scale-100 rotate-0")} />
      <Moon className={cn("h-4 w-4 transition-all", theme === "dark" ? "scale-100 rotate-0" : "scale-0 rotate-90 absolute")} />
    </button>
  );
};
