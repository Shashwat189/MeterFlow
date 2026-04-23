import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/Logo";
import { ArrowRight, Code2, Shield, User, Activity, BarChart3, Lock, Zap, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

const ROLES = [
  {
    id: "admin",
    icon: Shield,
    title: "Platform Admin",
    desc: "Operate the MeterFlow platform. Full visibility into customers, APIs, billing, and infrastructure.",
    cta: "Open admin console",
    href: "/admin",
  },
  {
    id: "owner",
    icon: Code2,
    title: "API Owner",
    desc: "Publish APIs, set usage-based pricing, manage keys, and watch revenue grow in real time.",
    cta: "Open owner workspace",
    href: "/owner",
  },
  {
    id: "consumer",
    icon: User,
    title: "API Consumer",
    desc: "Discover APIs, manage your keys, and track exactly how much you're consuming each cycle.",
    cta: "Open consumer workspace",
    href: "/consumer",
  },
];

const FEATURES = [
  { icon: Activity, t: "Real-time metering", d: "Sub-second event ingestion. ClickHouse-backed analytics." },
  { icon: BarChart3, t: "Usage-based billing", d: "Tiered, per-request, or hybrid models. Stripe-native." },
  { icon: Zap, t: "Edge-routed", d: "Global API gateway with P50 < 40ms across 6 regions." },
  { icon: Lock, t: "Enterprise security", d: "SOC 2 Type II, GDPR, hardware-key SSO, full audit log." },
];

const Index = () => (
  <div className="min-h-screen w-full bg-background">
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="container mx-auto h-14 flex items-center justify-between px-6">
        <Logo />
        <nav className="hidden md:flex items-center gap-6 text-[13px] text-muted-foreground">
          <Link to="/product" className="hover:text-foreground transition-colors">Product</Link>
          <Link to="/pricing" className="hover:text-foreground transition-colors">Pricing</Link>
        </nav>
        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <Button asChild variant="ghost" size="sm" className="h-8 text-[13px]"><Link to="/login">Sign in</Link></Button>
          <Button asChild size="sm" className="h-8 text-[13px]"><Link to="/signup">Get started</Link></Button>
        </div>
      </div>
    </header>

    <main>
      {/* Hero */}
      <section className="container mx-auto px-6 pt-20 pb-14 max-w-5xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-2.5 py-1 text-[11px] text-muted-foreground mb-6">
          <span className="h-1.5 w-1.5 rounded-full bg-success" />
          <span className="text-foreground font-medium">v4.2</span>
          <span className="text-border">·</span>
          Real-time metering, now in 6 regions
        </div>

        <h1 className="max-w-3xl text-[40px] sm:text-5xl md:text-[56px] font-semibold tracking-[-0.025em] leading-[1.05] text-foreground">
          The metering layer for usage-based APIs.
        </h1>

        <p className="mt-5 max-w-xl text-[15px] text-muted-foreground leading-relaxed">
          MeterFlow gives engineering teams everything they need to publish, meter, and monetize APIs
          — without rebuilding billing infrastructure from scratch.
        </p>

        <div className="mt-7 flex items-center gap-2 flex-wrap">
          <Button asChild size="default" className="h-10 px-5 text-[13px]">
            <Link to="/signup">Start free trial<ArrowRight className="h-3.5 w-3.5 ml-1" /></Link>
          </Button>
          <Button asChild variant="outline" size="default" className="h-10 px-5 text-[13px]">
            <Link to="/login">View live demo</Link>
          </Button>
        </div>

        <div className="mt-12 flex items-center gap-6 text-[12px] text-muted-foreground">
          <span className="text-[11px] uppercase tracking-[0.1em]">Trusted by</span>
          <span className="flex items-center gap-5 text-foreground/70 font-semibold tracking-tight">
            <span>Northwind</span>
            <span>Vectorize</span>
            <span>Mapforge</span>
            <span className="hidden sm:inline">Cohere Labs</span>
          </span>
        </div>
      </section>

      {/* Role preview */}
      <section id="product" className="border-t border-border bg-card/50">
        <div className="container mx-auto px-6 py-14 scroll-mt-20">
          <div className="mb-8 max-w-2xl">
            <div className="eyebrow text-primary">Live preview</div>
            <h2 className="mt-2 text-2xl md:text-[28px] font-semibold tracking-tight">Explore by role</h2>
            <p className="mt-2 text-[14px] text-muted-foreground">Click into any workspace below — fully populated with realistic data.</p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {ROLES.map((r) => {
              const Icon = r.icon;
              return (
                <Link key={r.id} to={r.href}
                  className="group rounded-lg border border-border bg-card p-5 transition-colors hover:border-foreground/25">
                  <div className="grid h-8 w-8 place-items-center rounded-md border border-border bg-muted text-foreground">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 text-[15px] font-semibold tracking-tight">{r.title}</h3>
                  <p className="mt-1.5 text-[13px] text-muted-foreground leading-relaxed min-h-[60px]">{r.desc}</p>
                  <div className="mt-4 inline-flex items-center gap-1 text-[12px] font-medium text-primary group-hover:gap-1.5 transition-all">
                    {r.cta} <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="border-t border-border">
        <div className="container mx-auto px-6 py-14">
          <div className="mb-8 max-w-2xl">
            <div className="eyebrow">Platform</div>
            <h2 className="mt-2 text-2xl md:text-[28px] font-semibold tracking-tight">Production-ready primitives</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.t} className="rounded-lg border border-border bg-card p-5 transition-colors hover:border-foreground/20">
                  <Icon className="h-4 w-4 text-foreground" />
                  <h3 className="mt-4 text-[13px] font-semibold">{f.t}</h3>
                  <p className="mt-1.5 text-[12px] text-muted-foreground leading-relaxed">{f.d}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-t border-border bg-card/50">
        <div className="container mx-auto px-6 py-14 scroll-mt-20">
          <div className="mb-8 max-w-2xl">
            <div className="eyebrow text-primary">Pricing</div>
            <h2 className="mt-2 text-2xl md:text-[28px] font-semibold tracking-tight">Simple, usage-based plans</h2>
            <p className="mt-2 text-[14px] text-muted-foreground">Start free. Pay only for what you meter. No seat fees, ever.</p>
          </div>
          <div className="grid gap-3 md:grid-cols-3 max-w-5xl">
            {[
              { name: "Developer", price: "$0", per: "/ month", desc: "For prototypes & side projects.", cta: "Start free", highlight: false,
                features: ["100K requests / month", "1 API · 3 keys", "Community support", "7-day log retention"] },
              { name: "Team", price: "$49", per: "/ month + usage", desc: "For growing engineering teams.", cta: "Start 14-day trial", highlight: true,
                features: ["10M requests included", "Unlimited APIs & keys", "Stripe-native billing", "30-day log retention", "Email + Slack support"] },
              { name: "Enterprise", price: "Custom", per: "annual", desc: "For regulated & high-volume orgs.", cta: "Talk to sales", highlight: false,
                features: ["Unlimited volume", "SSO · SAML · SCIM", "Dedicated infrastructure", "99.99% SLA", "24/7 priority support"] },
            ].map((p) => (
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
                  <Link to={p.name === "Enterprise" ? "/login" : "/signup"}>{p.cta}</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-card">
        <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="text-[11px] text-muted-foreground">© 2025 MeterFlow, Inc. · All rights reserved.</div>
          <div className="flex items-center gap-4 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-success" />All systems normal</span>
            <a className="hover:text-foreground cursor-pointer">Status</a><a className="hover:text-foreground cursor-pointer">Privacy</a><a className="hover:text-foreground cursor-pointer">Terms</a>
          </div>
        </div>
      </footer>
    </main>
  </div>
);

export default Index;
