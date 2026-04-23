import { AppShell } from "@/components/layout/AppShell";
import { Panel } from "@/components/dashboard/Primitives";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

const ConsumerSettings = () => (
  <AppShell role="consumer" title="Settings" subtitle="Profile, notifications, and security">
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel title="Profile">
        <div className="grid gap-4">
          <div className="space-y-1.5"><Label>Full name</Label><Input defaultValue="Sofia Reyes" /></div>
          <div className="space-y-1.5"><Label>Email</Label><Input defaultValue="sofia@mapforge.co" type="email" /></div>
          <div className="space-y-1.5"><Label>Company</Label><Input defaultValue="Mapforge Co." /></div>
        </div>
        <div className="flex justify-end gap-2 pt-5">
          <Button variant="outline">Cancel</Button>
          <Button>Save</Button>
        </div>
      </Panel>

      <Panel title="Notifications">
        <div className="space-y-4">
          {[
            { l: "80% quota warning", d: "Email alert at 80% usage" },
            { l: "Failed requests", d: "Notify when error rate spikes" },
            { l: "Monthly invoice", d: "Email each invoice as PDF" },
          ].map((n, i) => (
            <div key={n.l} className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium">{n.l}</div>
                <div className="text-[11px] text-muted-foreground">{n.d}</div>
              </div>
              <Switch defaultChecked={i < 2} />
            </div>
          ))}
        </div>
      </Panel>
    </div>
  </AppShell>
);

export default ConsumerSettings;
