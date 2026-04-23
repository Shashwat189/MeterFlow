import { AppShell } from "@/components/layout/AppShell";
import { Panel } from "@/components/dashboard/Primitives";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { requestLogs } from "@/lib/mockData";
import { Download, Pause, Play, Search } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const statusColor = (s: number) =>
  s < 300 ? "text-success" : s < 400 ? "text-info" : s < 500 ? "text-warning" : "text-destructive";
const methodColor = (m: string) =>
  m === "GET" ? "bg-info/10 text-info" : m === "POST" ? "bg-success/10 text-success" : "bg-warning/10 text-warning";

const AdminLogs = () => {
  const [streaming, setStreaming] = useState(true);
  return (
    <AppShell role="admin" title="Request logs" subtitle="Live tail across the entire platform">
      <Panel
        title="Live tail"
        description={streaming ? "Streaming · 10 events/s" : "Paused"}
        action={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setStreaming((s) => !s)}>
              {streaming ? <><Pause className="h-3.5 w-3.5 mr-1.5" />Pause</> : <><Play className="h-3.5 w-3.5 mr-1.5" />Resume</>}
            </Button>
            <Button variant="outline" size="sm"><Download className="h-3.5 w-3.5 mr-1.5" />Export</Button>
          </div>
        }
      >
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Filter by endpoint, key, status code…" className="pl-9 h-9 mono text-xs" />
        </div>
        <div className="rounded-lg border border-border bg-[hsl(var(--background))] overflow-hidden">
          <div className="grid grid-cols-[120px_64px_1fr_180px_80px_72px] gap-3 px-4 py-2 border-b border-border bg-muted/30 text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
            <div>Timestamp</div><div>Method</div><div>Endpoint</div><div>API key</div><div>Status</div><div className="text-right">Latency</div>
          </div>
          <div className="divide-y divide-border max-h-[480px] overflow-y-auto mono text-xs">
            {requestLogs.map((r, idx) => (
              <div key={idx} className="grid grid-cols-[120px_64px_1fr_180px_80px_72px] gap-3 px-4 py-2 hover:bg-muted/40 transition-colors">
                <div className="text-muted-foreground">{r.ts}</div>
                <div><span className={cn("rounded px-1.5 py-0.5 text-[10px] font-semibold", methodColor(r.method))}>{r.method}</span></div>
                <div className="truncate">{r.endpoint}</div>
                <div className="text-muted-foreground truncate">{r.key}</div>
                <div className={statusColor(r.status)}>{r.status}</div>
                <div className="text-right text-muted-foreground">{r.latency}</div>
              </div>
            ))}
          </div>
        </div>
      </Panel>
    </AppShell>
  );
};

export default AdminLogs;
