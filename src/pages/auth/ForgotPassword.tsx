import { Link } from "react-router-dom";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { CheckCircle2, Loader2, Mail } from "lucide-react";

const ForgotPassword = () => {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 700);
  };
  return (
    <AuthLayout
      title={sent ? "Check your inbox" : "Reset your password"}
      subtitle={sent ? "We've sent a secure password reset link to your email." : "We'll send you a secure link to set a new password."}
      footer={<Link to="/login" className="hover:underline">← Back to sign in</Link>}
    >
      {sent ? (
        <div className="space-y-5">
          <div className="rounded-lg border border-success/30 bg-success/10 p-4 flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-success mt-0.5" />
            <div>
              <div className="text-sm font-medium">Reset link sent</div>
              <div className="text-xs text-muted-foreground mt-1">Check your spam folder if it doesn't arrive within 5 minutes.</div>
            </div>
          </div>
          <Button asChild className="w-full"><Link to="/login">Return to sign in</Link></Button>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email">Email address</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="email" type="email" placeholder="you@company.com" required className="h-10 pl-9" />
            </div>
          </div>
          <Button type="submit" disabled={loading} className="w-full h-10">
            {loading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Sending…</> : "Send reset link"}
          </Button>
        </form>
      )}
    </AuthLayout>
  );
};

export default ForgotPassword;
