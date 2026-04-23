import { AppShell } from "@/components/layout/AppShell";
import { Panel, StatCard, StatusPill } from "@/components/dashboard/Primitives";
import { RequestsChart, StatusPieChart, TopApisChart, RevenueChart } from "@/components/dashboard/Charts";
import { adminUsers, platformApis, revenueByMonth, statusBreakdown, topApis, usageOverTime } from "@/lib/mockData";
import { Activity, DollarSign, Network, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const AdminDashboard = () => (
  <AppShell role="admin" title="Platform overview" subtitle="Real-time view of MeterFlow infrastructure, customers, and revenue">
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Total users" value="12,847" delta="+8.2%" icon={Users} hint="3,221 API Owners · 9,626 Consumers" />
      <StatCard label="Active APIs" value="1,284" delta="+12.4%" icon={Network} hint="98.4% healthy · 1.6% degraded" />
      <StatCard label="Requests (30d)" value="487.2M" delta="+24.1%" icon={Activity} hint="P95 latency 142ms" />
      <StatCard label="Revenue (MRR)" value="$248,710" delta="+18.6%" icon={DollarSign} hint="Net retention 124%" />
    </div>

    <div className="mt-6 grid gap-4 lg:grid-cols-3">
      <Panel className="lg:col-span-2" title="Requests across the platform" description="Last 24 hours · all regions"
        action={<div className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-primary" />Requests</span>
        </div>}>
        <RequestsChart data={usageOverTime} />
      </Panel>
      <Panel title="Status distribution" description="Last 7 days, sampled">
        <StatusPieChart data={statusBreakdown} />
      </Panel>
    </div>

    <div className="mt-6 grid gap-4 lg:grid-cols-3">
      <Panel className="lg:col-span-2" title="Revenue & MRR" description="Trailing 10 months">
        <RevenueChart data={revenueByMonth} />
      </Panel>
      <Panel title="Top APIs by volume">
        <TopApisChart data={topApis} />
      </Panel>
    </div>

    <div className="mt-6 grid gap-4 lg:grid-cols-2">
      <Panel
        title="Recent users"
        description="Latest signups and role changes"
        action={<Button asChild variant="ghost" size="sm" className="text-xs">
          <Link to="/admin/users">View all <ArrowRight className="h-3 w-3 ml-1" /></Link>
        </Button>}
      >
        <div className="-mx-5 -mb-5 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-[11px] text-muted-foreground uppercase tracking-wider">
              <tr className="border-b border-border">
                <th className="text-left px-5 py-2 font-medium">User</th>
                <th className="text-left px-3 py-2 font-medium">Role</th>
                <th className="text-right px-5 py-2 font-medium">Usage</th>
              </tr>
            </thead>
            <tbody>
              {adminUsers.slice(0, 5).map((u) => (
                <tr key={u.id} className="border-b border-border last:border-0 hover:bg-muted/40">
                  <td className="px-5 py-3">
                    <div className="font-medium">{u.name}</div>
                    <div className="text-xs text-muted-foreground">{u.email}</div>
                  </td>
                  <td className="px-3 py-3 text-xs text-muted-foreground">{u.role}</td>
                  <td className="px-5 py-3 text-right mono text-xs">{u.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel
        title="API health"
        description="Live status across all published APIs"
        action={<Button asChild variant="ghost" size="sm" className="text-xs">
          <Link to="/admin/apis">View all <ArrowRight className="h-3 w-3 ml-1" /></Link>
        </Button>}
      >
        <div className="-mx-5 -mb-5 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-[11px] text-muted-foreground uppercase tracking-wider">
              <tr className="border-b border-border">
                <th className="text-left px-5 py-2 font-medium">API</th>
                <th className="text-left px-3 py-2 font-medium">Owner</th>
                <th className="text-right px-5 py-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {platformApis.slice(0, 5).map((a) => (
                <tr key={a.id} className="border-b border-border last:border-0 hover:bg-muted/40">
                  <td className="px-5 py-3">
                    <div className="mono text-xs">{a.name}</div>
                    <div className="text-[11px] text-muted-foreground">{a.requests} req · {a.latency}</div>
                  </td>
                  <td className="px-3 py-3 text-xs">{a.owner}</td>
                  <td className="px-5 py-3 text-right"><StatusPill status={a.status as any} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  </AppShell>
);

export default AdminDashboard;
