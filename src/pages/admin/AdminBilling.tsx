import { AppShell } from "@/components/layout/AppShell";
import { Panel, StatCard, StatusPill } from "@/components/dashboard/Primitives";
import { RevenueChart } from "@/components/dashboard/Charts";
import { invoices, revenueByMonth } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { DollarSign, TrendingUp, Receipt, RotateCcw } from "lucide-react";

const AdminBilling = () => (
  <AppShell role="admin" title="Billing control" subtitle="Platform-wide revenue, subscriptions, and adjustments">
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="MRR" value="$248,710" delta="+18.6%" icon={DollarSign} />
      <StatCard label="ARR" value="$2.98M" delta="+22.4%" icon={TrendingUp} />
      <StatCard label="Outstanding" value="$8,420" hint="14 invoices pending" icon={Receipt} />
      <StatCard label="Refunds (30d)" value="$1,284" deltaTone="flat" delta="0.5% of revenue" icon={RotateCcw} />
    </div>

    <div className="mt-6">
      <Panel title="Revenue trend" description="Trailing 10 months · Recognized + MRR">
        <RevenueChart data={revenueByMonth} />
      </Panel>
    </div>

    <div className="mt-6">
      <Panel title="Recent transactions" description={`Last ${invoices.length} invoices`}>
        <div className="-mx-5 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-[11px] text-muted-foreground uppercase tracking-wider">
              <tr className="border-y border-border bg-muted/30">
                <th className="text-left px-5 py-2.5 font-medium">Invoice</th>
                <th className="text-left px-3 py-2.5 font-medium">Date</th>
                <th className="text-left px-3 py-2.5 font-medium">Plan</th>
                <th className="text-right px-3 py-2.5 font-medium">Amount</th>
                <th className="text-left px-3 py-2.5 font-medium">Status</th>
                <th className="px-5 py-2.5 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((i) => (
                <tr key={i.id} className="border-b border-border last:border-0 hover:bg-muted/40">
                  <td className="px-5 py-3 mono text-xs">{i.id}</td>
                  <td className="px-3 py-3 text-xs">{i.date}</td>
                  <td className="px-3 py-3 text-xs text-muted-foreground">{i.plan}</td>
                  <td className="px-3 py-3 text-right mono">{i.amount}</td>
                  <td className="px-3 py-3"><StatusPill status={i.status as any} /></td>
                  <td className="px-5 py-3 text-right">
                    <Button variant="ghost" size="sm" className="h-8 text-xs">Refund</Button>
                    <Button variant="ghost" size="sm" className="h-8 text-xs">Adjust</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  </AppShell>
);

export default AdminBilling;
