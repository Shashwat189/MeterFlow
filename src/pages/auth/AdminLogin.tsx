import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Loader2, Lock } from "lucide-react";
import { toast } from "sonner";

const AdminLogin = () => {
  const [step, setStep] = useState<1 | 2>(1);
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const next = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep(2); }, 600);
  };
  const verify = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { toast.success("Admin session verified"); navigate("/admin"); }, 700);
  };

  return (
    <AuthLayout
      secure
      title={step === 1 ? "Administrator sign in" : "Two-factor verification"}
      subtitle={step === 1
        ? "Privileged access. All sessions are logged and audited."
        : "Enter the 6-digit code from your authenticator app to continue."}
      footer={<Link to="/login" className="hover:underline">← Back to standard sign in</Link>}
    >
      {step === 1 ? (
        <form onSubmit={next} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email">Admin email</Label>
            <Input id="email" type="email" placeholder="admin@meterflow.io" defaultValue="ethan@meterflow.io" required className="h-10" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" placeholder="••••••••••" defaultValue="strongadminpass" required className="h-10" />
          </div>
          <div className="rounded-md border border-border bg-muted/40 p-3 flex items-start gap-2.5">
            <Lock className="h-4 w-4 text-muted-foreground mt-0.5" />
            <div className="text-[11px] text-muted-foreground leading-relaxed">
              This portal requires hardware-backed 2FA. IP <span className="mono text-foreground">182.74.18.214</span> · device <span className="mono text-foreground">MBP-Ethan</span>
            </div>
          </div>
          <Button type="submit" disabled={loading} className="w-full h-10">
            {loading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Verifying credentials…</> : "Continue"}
          </Button>
        </form>
      ) : (
        <form onSubmit={verify} className="space-y-5">
          <div className="flex justify-center">
            <InputOTP maxLength={6} value={otp} onChange={setOtp}>
              <InputOTPGroup>
                <InputOTPSlot index={0} className="h-12 w-12 text-lg" />
                <InputOTPSlot index={1} className="h-12 w-12 text-lg" />
                <InputOTPSlot index={2} className="h-12 w-12 text-lg" />
                <InputOTPSlot index={3} className="h-12 w-12 text-lg" />
                <InputOTPSlot index={4} className="h-12 w-12 text-lg" />
                <InputOTPSlot index={5} className="h-12 w-12 text-lg" />
              </InputOTPGroup>
            </InputOTP>
          </div>
          <p className="text-center text-xs text-muted-foreground">Code expires in <span className="text-foreground font-medium mono">00:42</span></p>
          <Button type="submit" disabled={loading || otp.length < 6} className="w-full h-10">
            {loading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Verifying…</> : "Verify & sign in"}
          </Button>
          <button type="button" onClick={() => setOtp("123456")} className="block w-full text-center text-xs text-muted-foreground hover:text-foreground">
            Use demo code <span className="mono text-foreground">123456</span>
          </button>
        </form>
      )}
    </AuthLayout>
  );
};

export default AdminLogin;
