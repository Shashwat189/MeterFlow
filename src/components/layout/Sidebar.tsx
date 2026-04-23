import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard, Users, Network, BarChart3, CreditCard, Activity, ScrollText,
  KeyRound, LineChart, Settings, Boxes, ChevronLeft, ChevronRight, LifeBuoy,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { Role, RoleBadge } from "./RoleBadge";
import { StatusDot } from "./StatusDot";

type Item = { to: string; label: string; icon: typeof LayoutDashboard; badge?: string };

const NAV: Record<Role, { section: string; items: Item[] }[]> = {
  admin: [
    {
      section: "Platform",
      items: [
        { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
        { to: "/admin/users", label: "Users", icon: Users },
        { to: "/admin/apis", label: "APIs", icon: Network },
        { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
      ],
    },
    {
      section: "Operations",
      items: [
        { to: "/admin/billing", label: "Billing", icon: CreditCard },
        { to: "/admin/health", label: "System Health", icon: Activity, badge: "1" },
        { to: "/admin/logs", label: "Logs", icon: ScrollText },
      ],
    },
  ],
  owner: [
    {
      section: "Workspace",
      items: [
        { to: "/owner", label: "Dashboard", icon: LayoutDashboard },
        { to: "/owner/apis", label: "APIs", icon: Boxes },
        { to: "/owner/keys", label: "API Keys", icon: KeyRound },
      ],
    },
    {
      section: "Insights",
      items: [
        { to: "/owner/analytics", label: "Usage Analytics", icon: LineChart },
        { to: "/owner/billing", label: "Billing", icon: CreditCard },
        { to: "/owner/settings", label: "Settings", icon: Settings },
      ],
    },
  ],
  consumer: [
    {
      section: "Workspace",
      items: [
        { to: "/consumer", label: "Dashboard", icon: LayoutDashboard },
        { to: "/consumer/keys", label: "API Keys", icon: KeyRound },
        { to: "/consumer/usage", label: "Usage", icon: LineChart },
      ],
    },
    {
      section: "Account",
      items: [
        { to: "/consumer/billing", label: "Billing", icon: CreditCard },
        { to: "/consumer/settings", label: "Settings", icon: Settings },
      ],
    },
  ],
};

export const Sidebar = ({ role }: { role: Role }) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const sections = NAV[role];

  return (
    <aside
      className={cn(
        "relative hidden md:flex flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-all duration-200",
        collapsed ? "w-[60px]" : "w-[220px]",
      )}
    >
      <div className={cn("flex items-center px-4 h-14 border-b border-sidebar-border", collapsed && "justify-center px-0")}>
        <Logo showText={!collapsed} />
      </div>

      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-5">
        {sections.map((sec) => (
          <div key={sec.section}>
            {!collapsed && (
              <div className="px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-sidebar-foreground/50">
                {sec.section}
              </div>
            )}
            <ul className="space-y-px">
              {sec.items.map((item) => {
                const active = location.pathname === item.to;
                const Icon = item.icon;
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      className={cn(
                        "group flex items-center gap-2.5 rounded-md px-2 py-1.5 text-[13px] font-medium transition-colors",
                        "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                        active && "bg-sidebar-accent text-sidebar-accent-foreground",
                        collapsed && "justify-center px-0",
                      )}
                    >
                      <Icon className={cn("h-4 w-4 shrink-0", active ? "text-foreground" : "text-sidebar-foreground/65 group-hover:text-sidebar-accent-foreground")} />
                      {!collapsed && <span className="flex-1">{item.label}</span>}
                      {!collapsed && item.badge && (
                        <span className="rounded bg-warning/15 text-warning px-1.5 py-0 text-[10px] font-semibold tabular-nums">{item.badge}</span>
                      )}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className={cn("border-t border-sidebar-border p-2.5", collapsed && "px-1.5")}>
        {!collapsed ? (
          <div className="rounded-md bg-sidebar-accent/60 px-2.5 py-2 mb-2 border border-sidebar-border">
            <div className="flex items-center gap-2">
              <StatusDot tone="success" />
              <span className="text-[11px] font-medium text-sidebar-accent-foreground">All systems normal</span>
            </div>
            <div className="text-[10px] text-sidebar-foreground/55 mt-0.5 mono">P95 84ms · 0.7% err</div>
          </div>
        ) : (
          <div className="grid place-items-center mb-2"><StatusDot tone="success" /></div>
        )}
        <div className={cn("flex items-center gap-2", collapsed && "flex-col")}>
          {!collapsed && <RoleBadge role={role} />}
          <button
            onClick={() => setCollapsed((v) => !v)}
            className="ml-auto grid h-6 w-6 place-items-center rounded hover:bg-sidebar-accent transition-colors text-sidebar-foreground/65"
            aria-label="Toggle sidebar"
          >
            {collapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
          </button>
        </div>
        {!collapsed && (
          <a href="#" className="mt-2.5 flex items-center gap-1.5 text-[11px] text-sidebar-foreground/55 hover:text-sidebar-accent-foreground transition-colors">
            <LifeBuoy className="h-3 w-3" /> Documentation
          </a>
        )}
      </div>
    </aside>
  );
};
