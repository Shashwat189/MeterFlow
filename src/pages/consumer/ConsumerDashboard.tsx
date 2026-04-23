import { AppShell } from "@/components/layout/AppShell";
import { Panel, StatCard, StatusPill } from "@/components/dashboard/Primitives";
import { RequestsChart, StatusPieChart } from "@/components/dashboard/Charts";
import { statusBreakdown, usageOverTime } from "@/lib/mockData";
import { Activity, Gauge, KeyRound, Sparkles } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

const ConsumerDashboard = () => (
  <AppShell role="consumer" title="Welcome, Sofia" subtitle="Your API consumption at a glance">
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Requests used (30d)" value="284,120" delta="+14.2%" icon={Activity} />
      <StatCard label="Remaining quota" value="715,880" hint="of 1,000,000 included" icon={Gauge} />
      <StatCard label="Active keys" value="3" hint="2 production · 1 staging" icon={KeyRound} />
      <StatCard label="Avg latency" value="98ms" delta="-12ms" deltaTone="up" icon={Gauge} />
    </div>

    <div className="mt-4">
      <Panel title="Quota usage" description="Resets May 1, 2025">
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Requests this period</span>
            <span className="mono">284,120 / 1,000,000</span>
          </div>
          <Progress value={28.4} className="h-2" />
          <div className="flex items-center justify-between text-[11px] text-muted-foreground">
            <span>Projected: <span className="text-foreground mono">412,000</span></span>
            <span>Resets in <span className="text-foreground mono">9 days</span></span>
          </div>
        </div>
      </Panel>
    </div>

    <div className="mt-6 grid gap-4 lg:grid-cols-3">
      <Panel className="lg:col-span-2" title="Request volume" description="Last 24 hours">
        <RequestsChart data={usageOverTime} />
      </Panel>
      <Panel title="Status distribution"><StatusPieChart data={statusBreakdown} /></Panel>
    </div>

    <div className="mt-6 grid gap-4 md:grid-cols-2">
      <div className="rounded-xl border border-primary/30 bg-primary/5 p-6">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 text-primary px-2 py-0.5 text-[10px] font-semibold">
          <Sparkles className="h-3 w-3" />Recommended
        </div>
        <h3 className="mt-3 text-base font-semibold">You're approaching 30% of quota</h3>
        <p className="mt-1.5 text-sm text-muted-foreground">Upgrade to Pro for 5M requests and priority routing — recommended based on your trajectory.</p>
        <Button className="mt-4">Upgrade to Pro</Button>
      </div>
      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="text-base font-semibold">Connected APIs</h3>
        <p className="mt-1.5 text-sm text-muted-foreground">You have 4 active integrations.</p>
        <div className="mt-4 space-y-2">
          {["payments-v2", "geocoder", "translate-api", "weather-pro"].map((n) => (
            <div key={n} className="flex items-center justify-between rounded-md border border-border bg-background/40 px-3 py-2">
              <div className="mono text-sm">{n}</div>
              <StatusPill status={n === "weather-pro" ? "down" : "active"} />
            </div>
          ))}
        </div>
      </div>
    </div>
  </AppShell>
);

export default ConsumerDashboard;
