import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { Role } from "./RoleBadge";

export const AppShell = ({
  role, title, subtitle, children,
}: { role: Role; title: string; subtitle?: string; children: ReactNode }) => (
  <div className="flex min-h-screen w-full bg-background">
    <Sidebar role={role} />
    <div className="flex-1 flex flex-col min-w-0">
      <Topbar role={role} title={title} subtitle={subtitle} />
      <main className="flex-1 px-5 sm:px-6 lg:px-7 py-5 lg:py-6 animate-fade-in">{children}</main>
    </div>
  </div>
);
