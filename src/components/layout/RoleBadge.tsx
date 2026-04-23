import { cn } from "@/lib/utils";
import { Shield, Code2, User } from "lucide-react";

export type Role = "admin" | "owner" | "consumer";

const ROLE_META: Record<Role, { label: string; icon: typeof Shield; cls: string }> = {
  admin: { label: "Admin", icon: Shield, cls: "bg-destructive/10 text-destructive border-destructive/20" },
  owner: { label: "API Owner", icon: Code2, cls: "bg-primary/10 text-primary border-primary/20" },
  consumer: { label: "Consumer", icon: User, cls: "bg-info/10 text-info border-info/20" },
};

export const RoleBadge = ({ role, className }: { role: Role; className?: string }) => {
  const m = ROLE_META[role];
  const Icon = m.icon;
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-medium", m.cls, className)}>
      <Icon className="h-3 w-3" />
      {m.label}
    </span>
  );
};
