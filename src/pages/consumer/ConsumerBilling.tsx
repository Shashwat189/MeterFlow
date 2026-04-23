import { AppShell } from "@/components/layout/AppShell";
import { Panel, StatCard, StatusPill } from "@/components/dashboard/Primitives";
import { invoices } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { CreditCard, Download } from "lucide-react";

const ConsumerBilling = () => (
  <AppShell role="consumer" title="Billing" subtitle="Your plan, payments, and invoices">
    <div className="grid gap-4 md:grid-cols-3 mb-6">
      <StatCard label="Current plan" value="Starter" hint="$19 / mo · 1M requests" />
      <StatCard label="Next charge" value="$19.00" hint="May 1, 2025" />
      <StatCard label="Payments YTD" value="$76.00" hint="4 invoices · all paid" />
    </div>

    <div className="grid gap-4 lg:grid-cols-3 mb-6">
      <Panel className="lg:col-span-2" title="Plan details">
        <div className="rounded-lg border border-primary/30 bg-primary/5 p-5">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs uppercase tracking-wider text-primary font-semibold">Starter plan</div>
              <div className="mt-1 text-2xl font-semibold tracking-tight">$19<span className="text-sm text-muted-foreground font-normal"> / month</span></div>
              <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                <li>• 1,000,000 requests / month</li>
                <li>• Up to 5 API integrations</li>
                <li>• 30-day request log retention</li>
                <li>• Email support</li>
              </ul>
            </div>
            <Button>Upgrade plan</Button>
          </div>
        </div>
      </Panel>

      <Panel title="Payment method">
        <div className="rounded-lg border border-border bg-background/40 p-4">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-14 place-items-center rounded-md gradient-brand text-primary-foreground text-[10px] font-bold">VISA</div>
            <div>
              <div className="text-sm font-medium mono">•••• 4242</div>
              <div className="text-xs text-muted-foreground">Expires 11 / 26</div>
            </div>
          </div>
          <Button variant="outline" size="sm" className="w-full mt-4"><CreditCard className="h-3.5 w-3.5 mr-1.5" />Update</Button>
        </div>
      </Panel>
    </div>

    <Panel title="Payment history">
      <div className="-mx-5 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-[11px] text-muted-foreground uppercase tracking-wider">
            <tr className="border-y border-border bg-muted/30">
              <th className="text-left px-5 py-2.5 font-medium">Invoice</th>
              <th className="text-left px-3 py-2.5 font-medium">Date</th>
              <th className="text-right px-3 py-2.5 font-medium">Amount</th>
              <th className="text-left px-3 py-2.5 font-medium">Status</th>
              <th className="px-5 py-2.5 text-right font-medium">PDF</th>
            </tr>
          </thead>
          <tbody>
            {invoices.slice(0, 4).map((i) => (
              <tr key={i.id} className="border-b border-border last:border-0 hover:bg-muted/40">
                <td className="px-5 py-3 mono text-xs">{i.id}</td>
                <td className="px-3 py-3 text-xs">{i.date}</td>
                <td className="px-3 py-3 text-right mono">{i.amount}</td>
                <td className="px-3 py-3"><StatusPill status={i.status as any} /></td>
                <td className="px-5 py-3 text-right">
                  <Button variant="ghost" size="icon" className="h-8 w-8"><Download className="h-3.5 w-3.5" /></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  </AppShell>
);

export default ConsumerBilling;
