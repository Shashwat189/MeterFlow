import { AppShell } from "@/components/layout/AppShell";
import { Panel, StatCard } from "@/components/dashboard/Primitives";
import { LatencyChart, RequestsChart, StatusPieChart, TopApisChart } from "@/components/dashboard/Charts";
import { statusBreakdown, topApis, usageOverTime } from "@/lib/mockData";
import { Activity, AlertTriangle, Gauge, Globe } from "lucide-react";

const AdminAnalytics = () => (
  <AppShell role="admin" title="Platform analytics" subtitle="Cross-tenant visibility into traffic, latency, and reliability">
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Requests / min" value="48,210" delta="+6.4%" icon={Activity} />
      <StatCard label="P95 latency" value="142ms" delta="-8ms" deltaTone="up" icon={Gauge} />
      <StatCard label="Error rate" value="0.74%" delta="-0.12pp" deltaTone="up" icon={AlertTriangle} />
      <StatCard label="Active regions" value="6" hint="us-east, us-west, eu-west, eu-cen, ap-south, ap-east" icon={Globe} />
    </div>

    <div className="mt-6 grid gap-4 lg:grid-cols-3">
      <Panel className="lg:col-span-2" title="Requests per minute" description="Last 24 hours">
        <RequestsChart data={usageOverTime} />
      </Panel>
      <Panel title="Response distribution" description="2xx / 4xx / 5xx">
        <StatusPieChart data={statusBreakdown} />
      </Panel>
    </div>

    <div className="mt-6 grid gap-4 lg:grid-cols-2">
      <Panel title="Latency trend (P95)" description="Last 24 hours">
        <LatencyChart data={usageOverTime} />
      </Panel>
      <Panel title="Top APIs by volume">
        <TopApisChart data={topApis} />
      </Panel>
    </div>
  </AppShell>
);

export default AdminAnalytics;
