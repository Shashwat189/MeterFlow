import { Link } from "react-router-dom";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Check, ArrowRight } from "lucide-react";

const TIERS = [
  {
    name: "Developer",
    price: "$0",
    per: "/ month",
    desc: "For prototypes & side projects.",
    cta: "Start free",
    href: "/signup",
    highlight: false,
    features: ["100K requests / month", "1 API · 3 keys", "Community support", "7-day log retention"],
  },
  {
    name: "Team",
    price: "$49",
    per: "/ month + usage",
    desc: "For growing engineering teams.",
    cta: "Start 14-day trial",
    href: "/signup",
    highlight: true,
    features: ["10M requests included", "Unlimited APIs & keys", "Stripe-native billing", "30-day log retention", "Email + Slack support"],
  },
  {
    name: "Enterprise",
    price: "Custom",
    per: "annual",
    desc: "For regulated & high-volume orgs.",
    cta: "Talk to sales",
    href: "/login",
    highlight: false,
    features: ["Unlimited volume", "SSO · SAML · SCIM", "Dedicated infrastructure", "99.99% SLA", "24/7 priority support"],
  },
];

const COMPARE_ROWS: { label: string; values: [string, string, string] }[] = [
  { label: "Included requests / mo", values: ["100K", "10M", "Custom"] },
  { label: "APIs", values: ["1", "Unlimited", "Unlimited"] },
  { label: "API keys", values: ["3", "Unlimited", "Unlimited"] },
  { label: "Log retention", values: ["7 days", "30 days", "1 year"] },
  { label: "Stripe-native billing", values: ["—", "✓", "✓"] },
  { label: "SSO / SAML / SCIM", values: ["—", "—", "✓"] },
  { label: "Dedicated infra", values: ["—", "—", "✓"] },
  { label: "Uptime SLA", values: ["—", "99.95%", "99.99%"] },
  { label: "Support", values: ["Community", "Email + Slack", "24/7 priority"] },
];

const FAQS = [
  { q: "How does usage-based billing work?", a: "We meter every request in real time and roll usage into a single Stripe-native invoice at the end of each billing cycle. You only pay for what you actually serve." },
  { q: "Can I switch plans at any time?", a: "Yes. Upgrades take effect immediately and we prorate charges. Downgrades apply at the start of your next billing cycle." },
  { q: "Do you charge per seat?", a: "Never. MeterFlow only charges for metered API requests — invite as many teammates as you need at no extra cost." },
  { q: "Is there a free trial of the Team plan?", a: "Yes — every new workspace gets a 14-day Team trial with no credit card required." },
];

const Pricing = () => (
  <MarketingShell>
    <section className="container mx-auto px-6 pt-14 pb-8 max-w-3xl">
      <div className="eyebrow text-primary">Pricing</div>
      <h1 className="mt-2 text-[36px] md:text-[44px] font-semibold tracking-[-0.022em] leading-[1.1]">Simple, usage-based pricing</h1>
      <p className="mt-3 max-w-xl text-[15px] text-muted-foreground leading-relaxed">
        Start free. Pay only for what you meter. No seat fees, no platform tax, no surprises at the end of the month.
      </p>
    </section>

    <section className="container mx-auto px-6 pb-14">
      <div className="grid gap-3 md:grid-cols-3 max-w-5xl">
        {TIERS.map((p) => (
          <div
            key={p.name}
            className={cn(
              "relative rounded-lg border bg-card p-6 flex flex-col",
              p.highlight ? "border-foreground/40" : "border-border",
            )}
          >
            {p.highlight && (
              <div className="absolute -top-2.5 left-5 inline-flex items-center rounded bg-foreground px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-background">
                Most popular
              </div>
            )}
            <div className="text-[13px] font-semibold">{p.name}</div>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="text-[28px] font-semibold tracking-tight tabular-nums">{p.price}</span>
              <span className="text-[12px] text-muted-foreground">{p.per}</span>
            </div>
            <p className="mt-1.5 text-[12px] text-muted-foreground">{p.desc}</p>
            <ul className="mt-5 space-y-2 text-[13px] flex-1">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-foreground/85">
                  <Check className="h-3.5 w-3.5 shrink-0 mt-0.5 text-foreground/55" strokeWidth={2.5} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <Button
              asChild
              variant={p.highlight ? "default" : "outline"}
              className="mt-6 h-9 w-full text-[13px]"
            >
              <Link to={p.href}>{p.cta}</Link>
            </Button>
          </div>
        ))}
      </div>
    </section>

    {/* Comparison table */}
    <section className="container mx-auto px-6 py-10 border-t border-border">
      <div className="mb-6 max-w-2xl">
        <h2 className="text-2xl md:text-[28px] font-semibold tracking-tight">Compare plans</h2>
        <p className="mt-2 text-[13px] text-muted-foreground">Everything that ships in every tier.</p>
      </div>
      <div className="max-w-5xl rounded-lg border border-border bg-card overflow-hidden">
        <div className="grid grid-cols-4 px-5 py-3 border-b border-border bg-muted/40 text-[11px] uppercase tracking-[0.08em] text-muted-foreground font-semibold">
          <div>Feature</div>
          <div className="text-center">Developer</div>
          <div className="text-center text-foreground">Team</div>
          <div className="text-center">Enterprise</div>
        </div>
        {COMPARE_ROWS.map((row, i) => (
          <div
            key={row.label}
            className={cn(
              "grid grid-cols-4 px-5 py-3 text-[13px] items-center",
              i !== COMPARE_ROWS.length - 1 && "border-b border-border",
            )}
          >
            <div className="text-foreground/85">{row.label}</div>
            {row.values.map((v, j) => (
              <div key={j} className={cn("text-center mono text-[12px]", v === "—" ? "text-muted-foreground" : "text-foreground")}>
                {v}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>

    {/* FAQ */}
    <section className="container mx-auto px-6 py-14 border-t border-border">
      <div className="mb-6 max-w-2xl">
        <h2 className="text-2xl md:text-[28px] font-semibold tracking-tight">Frequently asked questions</h2>
      </div>
      <div className="max-w-3xl grid gap-2">
        {FAQS.map((f) => (
          <details key={f.q} className="group rounded-lg border border-border bg-card p-4 transition-colors hover:border-foreground/20">
            <summary className="flex items-center justify-between cursor-pointer list-none">
              <span className="text-[13px] font-medium">{f.q}</span>
              <span className="text-muted-foreground text-base leading-none transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-[13px] text-muted-foreground leading-relaxed">{f.a}</p>
          </details>
        ))}
      </div>
    </section>

    {/* CTA */}
    <section className="container mx-auto px-6 pb-16 pt-4">
      <div className="max-w-4xl rounded-lg border border-border bg-card p-8 md:p-10">
        <h2 className="text-2xl md:text-[28px] font-semibold tracking-tight">Ready to meter your first request?</h2>
        <p className="mt-2 text-[13px] text-muted-foreground">Spin up a workspace in under 2 minutes — no credit card required.</p>
        <div className="mt-5 flex items-center gap-2 flex-wrap">
          <Button asChild size="default" className="h-10 px-5 text-[13px]">
            <Link to="/signup">Start free trial<ArrowRight className="h-3.5 w-3.5 ml-1" /></Link>
          </Button>
          <Button asChild variant="outline" size="default" className="h-10 px-5 text-[13px]">
            <Link to="/login">View live demo</Link>
          </Button>
        </div>
      </div>
    </section>
  </MarketingShell>
);

export default Pricing;
