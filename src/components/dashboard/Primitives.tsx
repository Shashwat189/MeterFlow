import { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export const StatCard = ({
  label, value, delta, deltaTone = "up", icon: Icon, hint,
}: {
  label: string; value: ReactNode; delta?: string; deltaTone?: "up" | "down" | "flat"; icon?: LucideIcon; hint?: string;
}) => (
  <div className="rounded-lg border border-border bg-card p-4 shadow-card transition-colors hover:border-foreground/20">
    <div className="flex items-center justify-between gap-3">
      <div className="text-[11px] font-medium text-muted-foreground uppercase tracking-[0.08em]">{label}</div>
      {Icon && <Icon className="h-3.5 w-3.5 text-muted-foreground" />}
    </div>
    <div className="mt-3 text-[22px] font-semibold tracking-tight tabular-nums leading-none">{value}</div>
    <div className="mt-2 flex items-center justify-between gap-2">
      {delta ? (
        <span className={cn(
          "inline-flex items-center gap-0.5 text-[11px] font-medium tabular-nums",
          deltaTone === "up" && "text-success",
          deltaTone === "down" && "text-destructive",
          deltaTone === "flat" && "text-muted-foreground",
        )}>
          {deltaTone === "up" && <ArrowUpRight className="h-3 w-3" />}
          {deltaTone === "down" && <ArrowDownRight className="h-3 w-3" />}
          {delta}
        </span>
      ) : <span />}
      {hint && <div className="text-[11px] text-muted-foreground truncate">{hint}</div>}
    </div>
  </div>
);

export const Panel = ({
  title, description, action, children, className,
}: { title?: string; description?: string; action?: ReactNode; children: ReactNode; className?: string }) => (
  <section className={cn("rounded-lg border border-border bg-card shadow-card", className)}>
    {(title || action) && (
      <header className="flex items-center justify-between gap-3 px-4 py-3 border-b border-border">
        <div className="min-w-0">
          {title && <h3 className="text-[13px] font-semibold tracking-tight">{title}</h3>}
          {description && <p className="text-[11px] text-muted-foreground mt-0.5">{description}</p>}
        </div>
        {action}
      </header>
    )}
    <div className="p-4">{children}</div>
  </section>
);

export const StatusPill = ({
  status,
}: { status: "active" | "suspended" | "healthy" | "degraded" | "down" | "live" | "draft" | "paid" | "refunded" | "operational" | "rotated" | "revoked" }) => {
  const map: Record<string, string> = {
    active: "bg-success/10 text-success border-success/20",
    healthy: "bg-success/10 text-success border-success/20",
    live: "bg-success/10 text-success border-success/20",
    paid: "bg-success/10 text-success border-success/20",
    operational: "bg-success/10 text-success border-success/20",
    degraded: "bg-warning/10 text-warning border-warning/20",
    rotated: "bg-warning/10 text-warning border-warning/20",
    suspended: "bg-destructive/10 text-destructive border-destructive/20",
    down: "bg-destructive/10 text-destructive border-destructive/20",
    revoked: "bg-destructive/10 text-destructive border-destructive/20",
    refunded: "bg-info/10 text-info border-info/20",
    draft: "bg-muted text-muted-foreground border-border",
  };
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium capitalize", map[status])}>
      <span className={cn(
        "h-1.5 w-1.5 rounded-full",
        ["active","healthy","live","paid","operational"].includes(status) && "bg-success",
        ["degraded","rotated"].includes(status) && "bg-warning",
        ["suspended","down","revoked"].includes(status) && "bg-destructive",
        status === "refunded" && "bg-info",
        status === "draft" && "bg-muted-foreground",
      )} />
      {status}
    </span>
  );
};
