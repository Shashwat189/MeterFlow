import { AppShell } from "@/components/layout/AppShell";
import { Panel } from "@/components/dashboard/Primitives";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const OwnerSettings = () => (
  <AppShell role="owner" title="Settings" subtitle="Workspace, profile, notifications, and security">
    <div className="grid gap-6 lg:grid-cols-3">
      <Panel title="Profile" description="Update your personal information" className="lg:col-span-2">
        <div className="flex items-center gap-4 mb-6">
          <Avatar className="h-16 w-16"><AvatarFallback className="gradient-brand text-primary-foreground font-semibold">AM</AvatarFallback></Avatar>
          <div>
            <Button variant="outline" size="sm">Upload photo</Button>
            <p className="text-[11px] text-muted-foreground mt-2">PNG or JPG, up to 2MB.</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5"><Label>Full name</Label><Input defaultValue="Aarav Mehta" /></div>
          <div className="space-y-1.5"><Label>Display name</Label><Input defaultValue="aarav" /></div>
          <div className="space-y-1.5 sm:col-span-2"><Label>Email</Label><Input defaultValue="aarav@northwind.dev" type="email" /></div>
          <div className="space-y-1.5"><Label>Company</Label><Input defaultValue="Northwind Labs" /></div>
          <div className="space-y-1.5"><Label>Timezone</Label><Input defaultValue="Asia/Kolkata (UTC+5:30)" /></div>
        </div>
        <div className="flex justify-end gap-2 pt-6">
          <Button variant="outline">Cancel</Button>
          <Button>Save changes</Button>
        </div>
      </Panel>

      <div className="space-y-6">
        <Panel title="Notifications">
          <div className="space-y-4">
            {[
              { l: "Quota threshold (80%)", d: "Email when usage exceeds 80%" },
              { l: "API errors > 1%", d: "Alert via email + Slack" },
              { l: "New invoice ready", d: "Email monthly invoice" },
              { l: "Product updates", d: "Occasional product news" },
            ].map((n, i) => (
              <div key={n.l} className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">{n.l}</div>
                  <div className="text-[11px] text-muted-foreground">{n.d}</div>
                </div>
                <Switch defaultChecked={i < 3} />
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Security">
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start">Change password</Button>
            <Button variant="outline" className="w-full justify-start">Enable 2FA</Button>
            <Button variant="outline" className="w-full justify-start text-destructive hover:text-destructive">Delete account</Button>
          </div>
        </Panel>
      </div>
    </div>
  </AppShell>
);

export default OwnerSettings;
