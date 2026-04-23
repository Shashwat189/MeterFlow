import { AppShell } from "@/components/layout/AppShell";
import { Panel, StatusPill } from "@/components/dashboard/Primitives";
import { Button } from "@/components/ui/button";
import { apiKeys } from "@/lib/mockData";
import { Copy, MoreHorizontal, Plus, RotateCw, Trash2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { toast } from "sonner";

const OwnerKeys = () => (
  <AppShell role="owner" title="API keys" subtitle="Manage credentials used to authenticate against your APIs">
    <Panel
      title="All keys"
      description="Production keys are masked. Last viewed in full at creation."
      action={<Button size="sm"><Plus className="h-3.5 w-3.5 mr-1.5" />Generate key</Button>}
    >
      <div className="-mx-5 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-[11px] text-muted-foreground uppercase tracking-wider">
            <tr className="border-y border-border bg-muted/30">
              <th className="text-left px-5 py-2.5 font-medium">Label</th>
              <th className="text-left px-3 py-2.5 font-medium">Key</th>
              <th className="text-left px-3 py-2.5 font-medium">Created</th>
              <th className="text-left px-3 py-2.5 font-medium">Last used</th>
              <th className="text-right px-3 py-2.5 font-medium">Usage</th>
              <th className="text-left px-3 py-2.5 font-medium">Status</th>
              <th className="px-5 py-2.5 w-10" />
            </tr>
          </thead>
          <tbody>
            {apiKeys.map((k) => (
              <tr key={k.id} className="border-b border-border last:border-0 hover:bg-muted/40">
                <td className="px-5 py-3">
                  <div className="font-medium">{k.label}</div>
                </td>
                <td className="px-3 py-3">
                  <div className="inline-flex items-center gap-2 rounded-md border border-border bg-muted/40 px-2 py-1 mono text-xs">
                    {k.key}
                    <button
                      onClick={() => { navigator.clipboard.writeText(k.key); toast.success("Copied to clipboard"); }}
                      className="text-muted-foreground hover:text-foreground"
                    ><Copy className="h-3 w-3" /></button>
                  </div>
                </td>
                <td className="px-3 py-3 text-xs text-muted-foreground">{k.created}</td>
                <td className="px-3 py-3 text-xs text-muted-foreground">{k.lastUsed}</td>
                <td className="px-3 py-3 text-right mono text-xs">{k.usage}</td>
                <td className="px-3 py-3"><StatusPill status={k.status as any} /></td>
                <td className="px-5 py-3 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem><RotateCw className="h-3.5 w-3.5 mr-2" />Rotate key</DropdownMenuItem>
                      <DropdownMenuItem>Edit label</DropdownMenuItem>
                      <DropdownMenuItem>View usage</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive focus:text-destructive">
                        <Trash2 className="h-3.5 w-3.5 mr-2" />Revoke
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  </AppShell>
);

export default OwnerKeys;
