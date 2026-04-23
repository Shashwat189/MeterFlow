import { AppShell } from "@/components/layout/AppShell";
import { Panel, StatusPill } from "@/components/dashboard/Primitives";
import { Button } from "@/components/ui/button";
import { ownerApis } from "@/lib/mockData";
import { Edit3, KeyRound, Plus, Trash2, ExternalLink } from "lucide-react";

const OwnerApis = () => (
  <AppShell role="owner" title="Your APIs" subtitle="Manage published APIs, drafts, and configuration">
    <Panel
      title="All APIs"
      description={`${ownerApis.length} APIs · 3 live · 1 draft`}
      action={<Button size="sm"><Plus className="h-3.5 w-3.5 mr-1.5" />Create API</Button>}
    >
      <div className="grid gap-4 md:grid-cols-2">
        {ownerApis.map((api) => (
          <div key={api.id} className="group rounded-xl border border-border bg-background/40 overflow-hidden hover:border-primary/40 hover:shadow-elev transition-all">
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <h3 className="mono font-semibold">{api.name}</h3>
                    <StatusPill status={api.status as any} />
                  </div>
                  <div className="mono text-[11px] text-muted-foreground mt-1.5 flex items-center gap-1">
                    {api.baseUrl} <ExternalLink className="h-3 w-3" />
                  </div>
                </div>
                <span className="text-[10px] font-medium text-primary bg-primary/10 border border-primary/20 rounded-md px-2 py-0.5">{api.plan}</span>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3">
                <div className="rounded-md bg-muted/40 px-3 py-2">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Requests</div>
                  <div className="mono text-sm font-semibold mt-0.5">{api.requests}</div>
                </div>
                <div className="rounded-md bg-muted/40 px-3 py-2">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Revenue</div>
                  <div className="mono text-sm font-semibold mt-0.5">{api.revenue}</div>
                </div>
                <div className="rounded-md bg-muted/40 px-3 py-2">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Errors</div>
                  <div className="mono text-sm font-semibold mt-0.5">0.6%</div>
                </div>
              </div>
            </div>
            <div className="flex border-t border-border bg-muted/20">
              <Button variant="ghost" size="sm" className="flex-1 rounded-none h-10 text-xs"><Edit3 className="h-3.5 w-3.5 mr-1.5" />Edit</Button>
              <Button variant="ghost" size="sm" className="flex-1 rounded-none h-10 text-xs border-x border-border"><KeyRound className="h-3.5 w-3.5 mr-1.5" />Keys</Button>
              <Button variant="ghost" size="sm" className="flex-1 rounded-none h-10 text-xs text-destructive hover:text-destructive"><Trash2 className="h-3.5 w-3.5 mr-1.5" />Delete</Button>
            </div>
          </div>
        ))}

        <button className="rounded-xl border-2 border-dashed border-border bg-background/40 p-8 grid place-items-center text-center hover:border-primary/50 hover:bg-primary/5 transition-all min-h-[240px]">
          <div>
            <div className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-primary/10 text-primary mb-3">
              <Plus className="h-5 w-5" />
            </div>
            <div className="text-sm font-medium">Publish a new API</div>
            <div className="text-xs text-muted-foreground mt-1 max-w-[220px]">Bring your own backend, define pricing, start metering in minutes.</div>
          </div>
        </button>
      </div>
    </Panel>
  </AppShell>
);

export default OwnerApis;
