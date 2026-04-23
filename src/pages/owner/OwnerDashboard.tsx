import { AppShell } from "@/components/layout/AppShell";
import { Panel, StatCard, StatusPill } from "@/components/dashboard/Primitives";
import { RequestsChart, RevenueChart } from "@/components/dashboard/Charts";
import { ownerApis, revenueByMonth, usageOverTime } from "@/lib/mockData";
import { Activity, AlertTriangle, DollarSign, KeyRound, ArrowRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const OwnerDashboard = () => (
  <AppShell role="owner" title="Welcome back, Aarav" subtitle="Here's how your APIs are performing today">
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Requests (30d)" value="2.64M" delta="+18.2%" icon={Activity} hint="Across 4 published APIs" />
      <StatCard label="Revenue (30d)" value="$14,250" delta="+22.4%" icon={DollarSign} hint="Pro plan · usage-based" />
      <StatCard label="Active API keys" value="12" hint="3 production · 9 staging" icon={KeyRound} />
      <StatCard label="Error rate" value="0.62%" delta="-0.18pp" deltaTone="up" icon={AlertTriangle} />
    </div>

    <div className="mt-6 grid gap-4 lg:grid-cols-3">
      <Panel className="lg:col-span-2" title="API usage" description="Requests across all your APIs · last 24h">
        <RequestsChart data={usageOverTime} />
      </Panel>
      <Panel title="Revenue trend" description="Last 10 months">
        <RevenueChart data={revenueByMonth.slice(-6)} />
      </Panel>
    </div>

    <div className="mt-6">
      <Panel
        title="Your APIs"
        description="Quick overview · click for details"
        action={
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm" className="text-xs">
              <Link to="/owner/apis">Manage all <ArrowRight className="h-3 w-3 ml-1" /></Link>
            </Button>
            <Button size="sm"><Plus className="h-3.5 w-3.5 mr-1.5" />Create API</Button>
          </div>
        }
      >
        <div className="grid gap-3 md:grid-cols-2">
          {ownerApis.map((api) => (
            <div key={api.id} className="group rounded-lg border border-border bg-background/40 p-4 hover:border-primary/40 hover:shadow-card transition-all">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <div className="mono text-sm font-medium">{api.name}</div>
                    <StatusPill status={api.status as any} />
                  </div>
                  <div className="mono text-[11px] text-muted-foreground mt-1 truncate">{api.baseUrl}</div>
                </div>
                <span className="text-[10px] text-muted-foreground rounded-md border border-border px-2 py-0.5">{api.plan}</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4 pt-3 border-t border-border">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Requests</div>
                  <div className="mono text-sm font-medium mt-0.5">{api.requests}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Revenue</div>
                  <div className="mono text-sm font-medium mt-0.5">{api.revenue}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  </AppShell>
);

export default OwnerDashboard;
