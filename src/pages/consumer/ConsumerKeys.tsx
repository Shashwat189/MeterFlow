import { AppShell } from "@/components/layout/AppShell";
import { Panel, StatusPill } from "@/components/dashboard/Primitives";
import { Button } from "@/components/ui/button";
import { apiKeys } from "@/lib/mockData";
import { Copy, Plus, RotateCw, Trash2 } from "lucide-react";
import { toast } from "sonner";

const ConsumerKeys = () => (
  <AppShell role="consumer" title="API keys" subtitle="Add API keys to start sending authenticated requests">
    <Panel
      title="Your keys"
      action={<Button size="sm"><Plus className="h-3.5 w-3.5 mr-1.5" />Add API key</Button>}
    >
      <div className="space-y-3">
        {apiKeys.slice(0, 3).map((k) => (
          <div key={k.id} className="rounded-lg border border-border bg-background/40 p-4 hover:border-border/80 transition-colors">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="text-sm font-medium">{k.label}</div>
                  <StatusPill status={k.status as any} />
                </div>
                <div className="inline-flex items-center gap-2 rounded-md border border-border bg-muted/40 px-2.5 py-1.5 mono text-xs">
                  {k.key}
                  <button onClick={() => { navigator.clipboard.writeText(k.key); toast.success("Copied"); }} className="text-muted-foreground hover:text-foreground">
                    <Copy className="h-3 w-3" />
                  </button>
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
                  <span>Created <span className="text-foreground">{k.created}</span></span>
                  <span>Last used <span className="text-foreground">{k.lastUsed}</span></span>
                  <span>Usage <span className="text-foreground mono">{k.usage}</span></span>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <Button variant="ghost" size="sm" className="h-8"><RotateCw className="h-3.5 w-3.5 mr-1.5" />Rotate</Button>
                <Button variant="ghost" size="sm" className="h-8 text-destructive hover:text-destructive"><Trash2 className="h-3.5 w-3.5 mr-1.5" />Revoke</Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  </AppShell>
);

export default ConsumerKeys;
