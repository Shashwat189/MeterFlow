import { ReactNode } from "react";
import { Logo } from "@/components/layout/Logo";
import { Shield } from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

export const AuthLayout = ({
  title, subtitle, footer, children, secure = false,
}: { title: string; subtitle?: string; footer?: ReactNode; children: ReactNode; secure?: boolean }) => (
  <div className="min-h-screen w-full bg-background relative overflow-hidden">
    <div className="absolute inset-0 grid-bg opacity-[0.4] dark:opacity-[0.18]" />
    <div className="absolute inset-x-0 -top-40 h-[480px] glow-bg pointer-events-none" />

    {/* Floating theme toggle — visible on every auth screen, all viewport sizes */}
    <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20">
      <ThemeToggle />
    </div>

    <div className="relative z-10 flex min-h-screen">
      {/* Left brand panel */}
      <aside className="hidden lg:flex w-[44%] flex-col justify-between p-12 border-r border-border/50">
        <Logo />
        <div className="space-y-6 max-w-md">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/50 px-3 py-1 text-[11px] text-muted-foreground backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse-dot" />
            Trusted by 4,200+ engineering teams
          </div>
          <h2 className="text-4xl font-semibold tracking-tight leading-[1.1]">
            Meter every request.<br />
            <span className="text-gradient">Bill with precision.</span>
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            MeterFlow turns API traffic into revenue. Real-time metering, usage-based pricing,
            and developer-grade analytics — all on one infrastructure layer.
          </p>
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border/50">
            {[
              { v: "99.99%", l: "Uptime SLA" },
              { v: "<40ms", l: "P50 latency" },
              { v: "SOC 2", l: "Type II" },
            ].map((s) => (
              <div key={s.l}>
                <div className="text-lg font-semibold tracking-tight">{s.v}</div>
                <div className="text-[11px] text-muted-foreground uppercase tracking-wider">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-[11px] text-muted-foreground">© 2025 MeterFlow, Inc. · SOC 2 · GDPR · HIPAA</div>
      </aside>

      {/* Right form panel */}
      <main className="flex-1 grid place-items-center p-6 sm:p-12">
        <div className="w-full max-w-[420px]">
          <div className="lg:hidden mb-8"><Logo /></div>

          {secure && (
            <div className="mb-6 inline-flex items-center gap-2 rounded-md border border-destructive/30 bg-destructive/10 px-3 py-1.5 text-[11px] font-medium text-destructive">
              <Shield className="h-3 w-3" /> Admin Access Only
            </div>
          )}

          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>}

          <div className="mt-8">{children}</div>

          {footer && <div className="mt-6 text-sm text-muted-foreground">{footer}</div>}
        </div>
      </main>
    </div>
  </div>
);
