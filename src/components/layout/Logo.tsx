import { cn } from "@/lib/utils";

/** MeterFlow brand mark — flat corporate identity.
 *  Single-color square mark with abstract metering glyph. No gradient, no glow.
 *  Inspired by Linear, Stripe, Vercel logo treatments. */
export const Logo = ({
  className,
  showText = true,
  tone = "auto",
}: {
  className?: string;
  showText?: boolean;
  tone?: "auto" | "onDark";
}) => (
  <div className={cn("flex items-center gap-2", className)}>
    <div className="grid h-7 w-7 place-items-center rounded-md bg-foreground text-background">
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
        {/* abstract M / flow lines */}
        <path d="M4 17V8" />
        <path d="M9 17V11" />
        <path d="M14 17v-3" />
        <path d="M19 17V6" />
      </svg>
    </div>
    {showText && (
      <div className="leading-none">
        <div className={cn(
          "text-[14px] font-semibold tracking-tight",
          tone === "onDark" ? "text-sidebar-accent-foreground" : "text-foreground",
        )}>
          MeterFlow
        </div>
      </div>
    )}
  </div>
);
