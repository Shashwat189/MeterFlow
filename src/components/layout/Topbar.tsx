import { Bell, Search, Command, ChevronDown, LogOut, Settings, UserCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Role } from "./RoleBadge";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

const ROLE_USER: Record<Role, { name: string; email: string; initials: string }> = {
  admin: { name: "Ethan Park", email: "ethan@meterflow.io", initials: "EP" },
  owner: { name: "Aarav Mehta", email: "aarav@northwind.dev", initials: "AM" },
  consumer: { name: "Sofia Reyes", email: "sofia@mapforge.co", initials: "SR" },
};

export const Topbar = ({ role, title, subtitle }: { role: Role; title: string; subtitle?: string }) => {
  const navigate = useNavigate();
  const user = ROLE_USER[role];

  return (
    <header className="sticky top-0 z-30 h-14 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="h-full px-5 flex items-center gap-4">
        <div className="min-w-0">
          <h1 className="text-[14px] font-semibold leading-tight truncate tracking-tight">{title}</h1>
          {subtitle && <p className="text-[12px] text-muted-foreground leading-tight truncate">{subtitle}</p>}
        </div>

        <div className="flex-1" />

        <div className="hidden lg:flex items-center gap-2 h-8 w-[280px] rounded-md border border-border bg-muted/50 px-2.5 text-[13px] text-muted-foreground hover:border-foreground/20 transition-colors cursor-text">
          <Search className="h-3.5 w-3.5" />
          <span>Search…</span>
          <span className="ml-auto inline-flex items-center gap-0.5 rounded border border-border bg-background px-1.5 py-0.5 text-[10px] font-medium font-mono">
            ⌘K
          </span>
        </div>

        <ThemeToggle />

        <button className="relative grid h-8 w-8 place-items-center rounded-md border border-border hover:bg-muted transition-colors">
          <Bell className="h-3.5 w-3.5" />
          <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-destructive" />
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className={cn("flex items-center gap-2 h-8 pl-1 pr-2 rounded-md border border-border hover:bg-muted transition-colors")}>
              <span className="grid h-6 w-6 place-items-center rounded bg-foreground text-background text-[10px] font-semibold">
                {user.initials}
              </span>
              <span className="hidden sm:flex flex-col items-start leading-tight">
                <span className="text-[12px] font-medium">{user.name}</span>
              </span>
              <ChevronDown className="h-3 w-3 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="font-normal">
              <div className="text-sm font-medium">{user.name}</div>
              <div className="text-xs text-muted-foreground">{user.email}</div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem><UserCircle className="mr-2 h-4 w-4" />Profile</DropdownMenuItem>
            <DropdownMenuItem><Settings className="mr-2 h-4 w-4" />Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => navigate("/")} className="text-destructive focus:text-destructive">
              <LogOut className="mr-2 h-4 w-4" />Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};
