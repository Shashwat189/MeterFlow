import { AppShell } from "@/components/layout/AppShell";
import { Panel, StatCard } from "@/components/dashboard/Primitives";
import { LatencyChart, RequestsChart, StatusPieChart } from "@/components/dashboard/Charts";
import { requestLogs, statusBreakdown, usageOverTime } from "@/lib/mockData";
import { Activity, AlertTriangle, CheckCircle2, Gauge } from "lucide-react";
import { cn } from "@/lib/utils";

const statusColor = (s: number) =>
  s < 300 ? "text-success" : s < 400 ? "text-info" : s < 500 ? "text-warning" : "text-destructive";

const ConsumerUsage = () => (
  <AppShell role="consumer" title="Usage" subtitle="Track your request history and health">
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Total requests" value="284,120" delta="+14.2%" icon={Activity} />
      <StatCard label="Successful" value="282,408" delta="99.4%" deltaTone="up" icon={CheckCircle2} />
      <StatCard label="Errors" value="1,712" delta="0.6%" deltaTone="down" icon={AlertTriangle} />
      <StatCard label="P95 latency" value="142ms" delta="-8ms" deltaTone="up" icon={Gauge} />
    </div>

    <div className="mt-6 grid gap-4 lg:grid-cols-3">
      <Panel className="lg:col-span-2" title="Requests over time"><RequestsChart data={usageOverTime} /></Panel>
      <Panel title="Success vs error"><StatusPieChart data={statusBreakdown} /></Panel>
    </div>

    <div className="mt-6">
      <Panel title="Latency"><LatencyChart data={usageOverTime} /></Panel>
    </div>

    <div className="mt-6">
      <Panel title="Recent requests" description="Last 10 events">
        <div className="-mx-5 overflow-x-auto mono text-xs">
          <div className="grid grid-cols-[110px_60px_1fr_70px_72px] gap-3 px-5 py-2 border-y border-border bg-muted/30 text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
            <div>Time</div><div>Method</div><div>Endpoint</div><div>Status</div><div className="text-right">Latency</div>
          </div>
          {requestLogs.map((r, i) => (
            <div key={i} className="grid grid-cols-[110px_60px_1fr_70px_72px] gap-3 px-5 py-2 border-b border-border last:border-0 hover:bg-muted/40">
              <div className="text-muted-foreground">{r.ts.slice(0, 8)}</div>
              <div>{r.method}</div>
              <div className="truncate">{r.endpoint}</div>
              <div className={cn(statusColor(r.status))}>{r.status}</div>
              <div className="text-right text-muted-foreground">{r.latency}</div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  </AppShell>
);

export default ConsumerUsage;
