import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/Logo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { ReactNode } from "react";

export const MarketingShell = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen w-full bg-background">
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="container mx-auto h-14 flex items-center justify-between px-6">
        <Link to="/"><Logo /></Link>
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

    <main>{children}</main>

    <footer className="border-t border-border mt-12 bg-card">
      <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="text-[11px] text-muted-foreground">© 2025 MeterFlow, Inc. · All rights reserved.</div>
        <div className="flex items-center gap-4 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-success" />All systems normal</span>
          <Link to="/product" className="hover:text-foreground">Product</Link>
          <Link to="/pricing" className="hover:text-foreground">Pricing</Link>
        </div>
      </div>
    </footer>
  </div>
);
