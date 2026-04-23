import { AppShell } from "@/components/layout/AppShell";
import { Panel, StatCard, StatusPill } from "@/components/dashboard/Primitives";
import { RevenueChart } from "@/components/dashboard/Charts";
import { invoices, revenueByMonth } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Check, CreditCard, Download, Sparkles } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const PLANS = [
  { name: "Free", price: "$0", suffix: "forever", features: ["10K requests / month", "1 API", "Community support", "30-day logs"], cta: "Current plan", current: false },
  { name: "Pro", price: "$49", suffix: "+ usage", features: ["100K included requests", "Unlimited APIs", "$0.0004 per extra req", "90-day logs", "Email support"], cta: "Current plan", current: true, highlight: true },
  { name: "Scale", price: "Custom", suffix: "annual", features: ["Volume pricing", "Dedicated infra", "SOC 2 + DPA", "1y log retention", "24/7 SLA support"], cta: "Contact sales", current: false },
];

const OwnerBilling = () => (
  <AppShell role="owner" title="Billing & plans" subtitle="Manage your subscription, payment methods, and invoices">
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <StatCard label="This month" value="$1,284.50" delta="+22.4%" hint="Renews May 1, 2025" />
      <StatCard label="Included usage" value="68% used" hint="68,210 / 100,000 requests" />
      <StatCard label="Overage" value="$84.20" hint="$0.0004 × 210,500 requests" />
    </div>

    <div className="mt-4 mb-6">
      <Panel title="Usage this billing period" description="Resets May 1">
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Requests</span>
            <span className="mono">68,210 / 100,000 included</span>
          </div>
          <Progress value={68.21} className="h-2" />
          <div className="flex items-center justify-between text-[11px] text-muted-foreground">
            <span>Projected at month end: <span className="text-foreground mono">94,300</span></span>
            <span>Reset in <span className="text-foreground mono">9 days</span></span>
          </div>
        </div>
      </Panel>
    </div>

    <div className="grid gap-4 md:grid-cols-3 mb-6">
      {PLANS.map((p) => (
        <div key={p.name} className={cn(
          "relative rounded-xl border bg-card p-6 shadow-card transition-all",
          p.highlight ? "border-primary/40 shadow-glow" : "border-border hover:border-border/80",
        )}>
          {p.highlight && (
            <span className="absolute -top-2.5 left-6 inline-flex items-center gap-1 rounded-full gradient-brand px-2.5 py-0.5 text-[10px] font-semibold text-primary-foreground">
              <Sparkles className="h-2.5 w-2.5" />Most popular
            </span>
          )}
          <div className="text-sm font-medium">{p.name}</div>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-3xl font-semibold tracking-tight">{p.price}</span>
            <span className="text-xs text-muted-foreground">/ {p.suffix}</span>
          </div>
          <ul className="mt-5 space-y-2 text-sm">
            {p.features.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <Check className="h-4 w-4 text-success mt-0.5 shrink-0" />
                <span className="text-muted-foreground">{f}</span>
              </li>
            ))}
          </ul>
          <Button className="w-full mt-6" variant={p.current ? "outline" : p.highlight ? "default" : "outline"} disabled={p.current}>
            {p.cta}
          </Button>
        </div>
      ))}
    </div>

    <div className="grid gap-4 lg:grid-cols-3">
      <Panel className="lg:col-span-2" title="Spend trend" description="Monthly invoiced amount">
        <RevenueChart data={revenueByMonth.slice(-6)} />
      </Panel>
      <Panel title="Payment method">
        <div className="rounded-lg border border-border bg-background/40 p-4">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-14 place-items-center rounded-md gradient-brand text-primary-foreground text-[10px] font-bold tracking-wider">VISA</div>
            <div>
              <div className="text-sm font-medium mono">•••• •••• •••• 4242</div>
              <div className="text-xs text-muted-foreground">Expires 09 / 27</div>
            </div>
          </div>
          <Button variant="outline" size="sm" className="w-full mt-4"><CreditCard className="h-3.5 w-3.5 mr-1.5" />Update card</Button>
        </div>
        <div className="mt-3 text-[11px] text-muted-foreground">Next charge <span className="text-foreground mono">May 1, 2025</span></div>
      </Panel>
    </div>

    <div className="mt-6">
      <Panel title="Invoices" description="Last 12 months">
        <div className="-mx-5 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-[11px] text-muted-foreground uppercase tracking-wider">
              <tr className="border-y border-border bg-muted/30">
                <th className="text-left px-5 py-2.5 font-medium">Invoice</th>
                <th className="text-left px-3 py-2.5 font-medium">Date</th>
                <th className="text-left px-3 py-2.5 font-medium">Plan</th>
                <th className="text-right px-3 py-2.5 font-medium">Amount</th>
                <th className="text-left px-3 py-2.5 font-medium">Status</th>
                <th className="px-5 py-2.5 text-right font-medium">PDF</th>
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
                    <Button variant="ghost" size="icon" className="h-8 w-8"><Download className="h-3.5 w-3.5" /></Button>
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

export default OwnerBilling;
