import { Link } from "react-router-dom";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { Button } from "@/components/ui/button";
import { Activity, BarChart3, Lock, Zap, Code2, Database, GitBranch, Globe, KeyRound, LineChart, ShieldCheck, Webhook, ArrowRight } from "lucide-react";

const PILLARS = [
  { icon: Activity, t: "Real-time metering", d: "Sub-second event ingestion with exactly-once semantics. Backed by ClickHouse for instant queries across billions of rows." },
  { icon: BarChart3, t: "Usage-based billing", d: "Tiered, per-request, or hybrid pricing models. Auto-syncs to Stripe with proration and overage handling baked in." },
  { icon: Zap, t: "Edge-routed gateway", d: "Global API gateway with P50 < 40ms across 6 regions. Automatic failover and per-region rate limits." },
  { icon: Lock, t: "Enterprise security", d: "SOC 2 Type II, GDPR, hardware-key SSO, SAML, SCIM provisioning, and a tamper-evident audit log on every action." },
];

const CAPABILITIES = [
  { icon: KeyRound, t: "API key management", d: "Issue, rotate, and revoke keys with scoped permissions and per-key rate limits." },
  { icon: LineChart, t: "Live analytics", d: "Customer-by-customer usage, error budgets, and revenue attribution in real time." },
  { icon: Webhook, t: "Webhooks & events", d: "Push usage, billing, and lifecycle events into your stack with retry-safe delivery." },
  { icon: Database, t: "Bring your own data", d: "Stream raw metering events to S3, Snowflake, or BigQuery for downstream BI." },
  { icon: ShieldCheck, t: "Quotas & throttling", d: "Token-bucket and sliding-window limits per key, customer, or endpoint." },
  { icon: Globe, t: "Multi-region routing", d: "Anycast DNS routes traffic to the closest healthy region automatically." },
  { icon: GitBranch, t: "Versioned APIs", d: "Ship breaking changes safely with traffic splitting and per-version metrics." },
  { icon: Code2, t: "SDKs in 8 languages", d: "Type-safe clients for TypeScript, Python, Go, Rust, Java, Ruby, PHP, and .NET." },
];

const Product = () => (
  <MarketingShell>
    <section className="container mx-auto px-6 pt-14 pb-10 max-w-3xl">
      <div className="eyebrow text-primary">Product</div>
      <h1 className="mt-2 text-[36px] md:text-[44px] font-semibold tracking-[-0.022em] leading-[1.1]">
        Everything you need to meter, monetize, and scale APIs.
      </h1>
      <p className="mt-4 max-w-xl text-[15px] text-muted-foreground leading-relaxed">
        One infrastructure layer for usage tracking, rate limiting, billing, and developer experience —
        so your team can focus on building the API, not the plumbing.
      </p>
      <div className="mt-6 flex items-center gap-2 flex-wrap">
        <Button asChild size="default" className="h-10 px-5 text-[13px]">
          <Link to="/signup">Start free trial<ArrowRight className="h-3.5 w-3.5 ml-1" /></Link>
        </Button>
        <Button asChild variant="outline" size="default" className="h-10 px-5 text-[13px]">
          <Link to="/pricing">See pricing</Link>
        </Button>
      </div>
    </section>

    {/* Pillars */}
    <section className="container mx-auto px-6 py-10 border-t border-border">
      <div className="grid gap-3 md:grid-cols-2 max-w-5xl">
        {PILLARS.map((p) => {
          const Icon = p.icon;
          return (
            <div key={p.t} className="rounded-lg border border-border bg-card p-5 transition-colors hover:border-foreground/20">
              <div className="grid h-8 w-8 place-items-center rounded-md border border-border bg-muted text-foreground">
                <Icon className="h-4 w-4" />
              </div>
              <h3 className="mt-4 text-[14px] font-semibold tracking-tight">{p.t}</h3>
              <p className="mt-1.5 text-[13px] text-muted-foreground leading-relaxed">{p.d}</p>
            </div>
          );
        })}
      </div>
    </section>

    {/* Capabilities grid */}
    <section className="container mx-auto px-6 py-10 border-t border-border">
      <div className="mb-6 max-w-2xl">
        <h2 className="text-2xl md:text-[28px] font-semibold tracking-tight">Built for production from day one</h2>
        <p className="mt-2 text-[13px] text-muted-foreground">Every primitive a serious API team needs — already wired together.</p>
      </div>
      <div className="grid gap-2.5 md:grid-cols-2 lg:grid-cols-4 max-w-6xl">
        {CAPABILITIES.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.t} className="rounded-lg border border-border bg-card p-4 transition-colors hover:border-foreground/20">
              <Icon className="h-4 w-4 text-foreground/70" />
              <h3 className="mt-3 text-[13px] font-semibold">{c.t}</h3>
              <p className="mt-1 text-[12px] text-muted-foreground leading-relaxed">{c.d}</p>
            </div>
          );
        })}
      </div>
    </section>

    {/* CTA */}
    <section className="container mx-auto px-6 py-14 border-t border-border">
      <div className="max-w-4xl rounded-lg border border-border bg-card p-8 md:p-10">
        <h2 className="text-2xl md:text-[28px] font-semibold tracking-tight">See it running with real data</h2>
        <p className="mt-2 text-[13px] text-muted-foreground">Every workspace ships pre-populated — no setup needed to explore.</p>
        <div className="mt-5 flex items-center gap-2 flex-wrap">
          <Button asChild size="default" className="h-10 px-5 text-[13px]">
            <Link to="/signup">Create free workspace<ArrowRight className="h-3.5 w-3.5 ml-1" /></Link>
          </Button>
          <Button asChild variant="outline" size="default" className="h-10 px-5 text-[13px]">
            <Link to="/login">View live demo</Link>
          </Button>
        </div>
      </div>
    </section>
  </MarketingShell>
);

export default Product;
