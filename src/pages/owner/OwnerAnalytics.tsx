import { AppShell } from "@/components/layout/AppShell";
import { Panel, StatCard } from "@/components/dashboard/Primitives";
import { LatencyChart, RequestsChart, StatusPieChart } from "@/components/dashboard/Charts";
import { statusBreakdown, usageOverTime } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Activity, AlertTriangle, Calendar, Gauge } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const OwnerAnalytics = () => (
  <AppShell role="owner" title="Usage analytics" subtitle="Detailed performance metrics for your APIs">
    <div className="flex flex-wrap items-center gap-2 mb-5">
      <Select defaultValue="all">
        <SelectTrigger className="w-[200px] h-9"><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All APIs (4)</SelectItem>
          <SelectItem value="payments">payments-v2</SelectItem>
          <SelectItem value="fraud">fraud-score</SelectItem>
          <SelectItem value="ocr">image-ocr</SelectItem>
        </SelectContent>
      </Select>
      <Select defaultValue="24h">
        <SelectTrigger className="w-[160px] h-9"><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectItem value="1h">Last hour</SelectItem>
          <SelectItem value="24h">Last 24 hours</SelectItem>
          <SelectItem value="7d">Last 7 days</SelectItem>
          <SelectItem value="30d">Last 30 days</SelectItem>
        </SelectContent>
      </Select>
      <Button variant="outline" size="sm" className="h-9"><Calendar className="h-3.5 w-3.5 mr-1.5" />Custom range</Button>
    </div>

    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Requests / min" value="1,842" delta="+12.1%" icon={Activity} />
      <StatCard label="P95 latency" value="124ms" delta="-6ms" deltaTone="up" icon={Gauge} />
      <StatCard label="Error rate" value="0.62%" delta="-0.18pp" deltaTone="up" icon={AlertTriangle} />
      <StatCard label="Throttled" value="0.04%" deltaTone="flat" delta="0.00pp" icon={AlertTriangle} />
    </div>

    <div className="mt-6 grid gap-4 lg:grid-cols-3">
      <Panel className="lg:col-span-2" title="Requests over time"><RequestsChart data={usageOverTime} /></Panel>
      <Panel title="Status breakdown"><StatusPieChart data={statusBreakdown} /></Panel>
    </div>

    <div className="mt-6">
      <Panel title="Latency (P95)"><LatencyChart data={usageOverTime} /></Panel>
    </div>
  </AppShell>
);

export default OwnerAnalytics;
