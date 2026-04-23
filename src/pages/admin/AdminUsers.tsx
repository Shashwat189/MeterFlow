import { AppShell } from "@/components/layout/AppShell";
import { Panel, StatusPill } from "@/components/dashboard/Primitives";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { adminUsers } from "@/lib/mockData";
import { MoreHorizontal, Search, Filter, Download, UserPlus } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const AdminUsers = () => (
  <AppShell role="admin" title="User management" subtitle="View, suspend, and manage role assignments across the platform">
    <Panel
      title="All users"
      description={`${adminUsers.length} of 12,847 shown`}
      action={
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm"><Filter className="h-3.5 w-3.5 mr-1.5" />Filter</Button>
          <Button variant="outline" size="sm"><Download className="h-3.5 w-3.5 mr-1.5" />Export</Button>
          <Button size="sm"><UserPlus className="h-3.5 w-3.5 mr-1.5" />Invite</Button>
        </div>
      }
    >
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search by name, email, or user ID…" className="pl-9 h-9" />
      </div>
      <div className="-mx-5 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-[11px] text-muted-foreground uppercase tracking-wider">
            <tr className="border-y border-border bg-muted/30">
              <th className="text-left px-5 py-2.5 font-medium">User</th>
              <th className="text-left px-3 py-2.5 font-medium">Role</th>
              <th className="text-right px-3 py-2.5 font-medium">APIs</th>
              <th className="text-right px-3 py-2.5 font-medium">Usage</th>
              <th className="text-left px-3 py-2.5 font-medium">Status</th>
              <th className="px-5 py-2.5 w-10" />
            </tr>
          </thead>
          <tbody>
            {adminUsers.map((u) => (
              <tr key={u.id} className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="grid h-8 w-8 place-items-center rounded-full bg-accent text-accent-foreground text-[11px] font-semibold">
                      {u.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <div className="font-medium">{u.name}</div>
                      <div className="text-xs text-muted-foreground">{u.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3 text-xs">{u.role}</td>
                <td className="px-3 py-3 text-right mono text-xs">{u.apis}</td>
                <td className="px-3 py-3 text-right mono text-xs">{u.usage}</td>
                <td className="px-3 py-3"><StatusPill status={u.status as any} /></td>
                <td className="px-5 py-3 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>View details</DropdownMenuItem>
                      <DropdownMenuItem>Change role</DropdownMenuItem>
                      <DropdownMenuItem>Reset password</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive focus:text-destructive">Suspend user</DropdownMenuItem>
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

export default AdminUsers;
