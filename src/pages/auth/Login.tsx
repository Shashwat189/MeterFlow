import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { GoogleButton } from "@/components/auth/GoogleButton";
import { toast } from "sonner";

const Login = () => {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("aarav@northwind.dev");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const role = email.includes("admin") ? "admin" : email.includes("consumer") || email.includes("sofia") ? "consumer" : "owner";
      toast.success(`Welcome back · routing to ${role} workspace`);
      navigate(`/${role}`);
    }, 700);
  };

  return (
    <AuthLayout
      title="Sign in to MeterFlow"
      subtitle="Welcome back. Enter your credentials to access your workspace."
      footer={<>Don't have an account? <Link to="/signup" className="text-primary font-medium hover:underline">Create one</Link></>}
    >
      <form onSubmit={submit} className="space-y-4">
        <GoogleButton
          label="Sign in with Google"
          onClick={() => {
            toast.success("Welcome back · routing to owner workspace");
            setTimeout(() => navigate("/owner"), 500);
          }}
        />

        <div className="relative my-5">
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-border" /></div>
          <div className="relative flex justify-center text-[11px] uppercase tracking-wider"><span className="bg-background px-2 text-muted-foreground">or with email</span></div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email">Work email</Label>
          <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" required className="h-10" />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link to="/forgot-password" className="text-xs text-primary hover:underline">Forgot password?</Link>
          </div>
          <div className="relative">
            <Input id="password" type={show ? "text" : "password"} placeholder="••••••••••" defaultValue="demopassword" required className="h-10 pr-10" />
            <button type="button" onClick={() => setShow((v) => !v)} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          <p className="text-[11px] text-muted-foreground pt-1">
            Demo: use <span className="mono text-foreground">admin@…</span>, <span className="mono text-foreground">aarav@…</span>, or <span className="mono text-foreground">sofia@…</span> to preview each role.
          </p>
        </div>

        <Button type="submit" disabled={loading} className="w-full h-10 mt-2">
          {loading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Signing in…</> : "Sign in"}
        </Button>

        <Link to="/admin-login" className="block text-center text-xs text-muted-foreground hover:text-foreground pt-1">
          Are you an administrator? <span className="text-foreground underline">Use secure access →</span>
        </Link>
      </form>
    </AuthLayout>
  );
};

export default Login;
