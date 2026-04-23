import { AppShell } from "@/components/layout/AppShell";
import { Panel, StatCard, StatusPill } from "@/components/dashboard/Primitives";
import { systemServices } from "@/lib/mockData";
import { Activity, Cpu, Database, Server } from "lucide-react";
import { LatencyChart } from "@/components/dashboard/Charts";
import { usageOverTime } from "@/lib/mockData";
import { Progress } from "@/components/ui/progress";

const AdminHealth = () => (
  <AppShell role="admin" title="System health" subtitle="Live status of every service in the MeterFlow stack">
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Uptime (30d)" value="99.992%" icon={Activity} hint="2m 18s of degraded service" />
      <StatCard label="Active workers" value="142 / 160" icon={Server} hint="EU region: 12 / 24 (degraded)" />
      <StatCard label="Queue depth" value="1,284" icon={Cpu} hint="BullMQ: meter-events" />
      <StatCard label="DB connections" value="412 / 800" icon={Database} hint="Postgres pgbouncer pool" />
    </div>

    <div className="mt-6 grid gap-4 lg:grid-cols-3">
      <Panel className="lg:col-span-2" title="Service status" description="Auto-refreshes every 10s">
        <div className="space-y-2">
          {systemServices.map((s) => (
            <div key={s.name} className="flex items-center gap-4 rounded-md border border-border bg-background/40 px-4 py-3 hover:bg-muted/40 transition-colors">
              <StatusPill status={s.status as any} />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium">{s.name}</div>
                <div className="text-[11px] text-muted-foreground">Region · {s.region}</div>
              </div>
              <div className="text-right">
                <div className="mono text-xs">{s.uptime}</div>
                <div className="text-[11px] text-muted-foreground">30d uptime</div>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="Resource utilization">
        <div className="space-y-5">
          {[
            { label: "CPU (avg)", value: 62, tone: "primary" },
            { label: "Memory", value: 71, tone: "primary" },
            { label: "Disk I/O", value: 38, tone: "primary" },
            { label: "Network out", value: 82, tone: "warning" },
          ].map((m) => (
            <div key={m.label}>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-muted-foreground">{m.label}</span>
                <span className="mono font-medium">{m.value}%</span>
              </div>
              <Progress value={m.value} className="h-1.5" />
            </div>
          ))}
        </div>
      </Panel>
    </div>

    <div className="mt-6">
      <Panel title="Gateway latency" description="Last 24 hours, P95">
        <LatencyChart data={usageOverTime} />
      </Panel>
    </div>
  </AppShell>
);

export default AdminHealth;
