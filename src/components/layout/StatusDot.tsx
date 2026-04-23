import { cn } from "@/lib/utils";

const TONE = {
  success: "bg-success",
  warning: "bg-warning",
  destructive: "bg-destructive",
  info: "bg-info",
  muted: "bg-muted-foreground",
} as const;

export const StatusDot = ({
  tone = "success",
  pulse = true,
  className,
}: { tone?: keyof typeof TONE; pulse?: boolean; className?: string }) => (
  <span className={cn("relative inline-flex h-2 w-2", className)}>
    {pulse && <span className={cn("absolute inline-flex h-full w-full rounded-full opacity-60 animate-ping", TONE[tone])} />}
    <span className={cn("relative inline-flex h-2 w-2 rounded-full", TONE[tone])} />
  </span>
);
