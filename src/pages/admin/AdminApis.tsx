import { AppShell } from "@/components/layout/AppShell";
import { Panel, StatusPill } from "@/components/dashboard/Primitives";
import { Button } from "@/components/ui/button";
import { platformApis } from "@/lib/mockData";
import { ExternalLink, Power, ScrollText } from "lucide-react";

const AdminApis = () => (
  <AppShell role="admin" title="Global APIs" subtitle="Every API published on MeterFlow infrastructure">
    <Panel title="Published APIs" description={`${platformApis.length} APIs · 1 degraded · 1 down`}>
      <div className="-mx-5 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-[11px] text-muted-foreground uppercase tracking-wider">
            <tr className="border-y border-border bg-muted/30">
              <th className="text-left px-5 py-2.5 font-medium">API</th>
              <th className="text-left px-3 py-2.5 font-medium">Owner</th>
              <th className="text-right px-3 py-2.5 font-medium">Requests (24h)</th>
              <th className="text-right px-3 py-2.5 font-medium">P50 latency</th>
              <th className="text-left px-3 py-2.5 font-medium">Status</th>
              <th className="px-5 py-2.5 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {platformApis.map((a) => (
              <tr key={a.id} className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors">
                <td className="px-5 py-3">
                  <div className="mono text-sm">{a.name}</div>
                  <div className="text-[11px] text-muted-foreground mono">{a.id}</div>
                </td>
                <td className="px-3 py-3 text-xs">{a.owner}</td>
                <td className="px-3 py-3 text-right mono text-xs">{a.requests}</td>
                <td className="px-3 py-3 text-right mono text-xs">{a.latency}</td>
                <td className="px-3 py-3"><StatusPill status={a.status as any} /></td>
                <td className="px-5 py-3 text-right">
                  <div className="inline-flex gap-1">
                    <Button variant="ghost" size="sm" className="h-8"><ScrollText className="h-3.5 w-3.5 mr-1" />Logs</Button>
                    <Button variant="ghost" size="sm" className="h-8"><ExternalLink className="h-3.5 w-3.5 mr-1" />Open</Button>
                    <Button variant="ghost" size="sm" className="h-8 text-destructive hover:text-destructive"><Power className="h-3.5 w-3.5 mr-1" />Disable</Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  </AppShell>
);

export default AdminApis;
