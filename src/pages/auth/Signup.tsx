import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Code2, User, Check, Loader2, Phone, ArrowLeft, ShieldCheck, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { GoogleButton } from "@/components/auth/GoogleButton";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const COUNTRY_CODES = [
  { code: "+1", label: "US" },
  { code: "+44", label: "UK" },
  { code: "+91", label: "IN" },
  { code: "+61", label: "AU" },
  { code: "+49", label: "DE" },
  { code: "+81", label: "JP" },
];

const MAX_OTP_ATTEMPTS = 5;
const VALID_DEMO_OTP = "123456";

const Signup = () => {
  const [step, setStep] = useState<"form" | "otp">("form");
  const [role, setRole] = useState<"owner" | "consumer">("owner");
  const [loading, setLoading] = useState(false);
  const [googleOpen, setGoogleOpen] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const navigate = useNavigate();

  // form fields needed across steps
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [dialCode, setDialCode] = useState("+1");
  const [phone, setPhone] = useState("");

  // OTP state
  const [otp, setOtp] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [attemptsUsed, setAttemptsUsed] = useState(0);
  const [locked, setLocked] = useState(false);
  const intervalRef = useRef<number | null>(null);
  const attemptsLeft = MAX_OTP_ATTEMPTS - attemptsUsed;

  const startTimer = () => {
    setSecondsLeft(60);
    if (intervalRef.current) window.clearInterval(intervalRef.current);
    intervalRef.current = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          if (intervalRef.current) window.clearInterval(intervalRef.current);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
  };

  useEffect(() => () => { if (intervalRef.current) window.clearInterval(intervalRef.current); }, []);

  const googleIdentity = { name: "Aarav Mehta", email: "aarav.mehta@gmail.com", initials: "AM" };

  const submitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.replace(/\D/g, "").length < 7) {
      toast.error("Please enter a valid mobile number");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("otp");
      setOtp("");
      setAttemptsUsed(0);
      setLocked(false);
      startTimer();
      toast.success(`Verification code sent to ${dialCode} ${phone}`);
    }, 700);
  };

  const verifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 6 || locked) return;
    setLoading(true);
    setTimeout(() => {
      if (otp === VALID_DEMO_OTP) {
        toast.success("Phone verified · welcome to MeterFlow");
        navigate(`/${role}`);
        return;
      }
      // Wrong code path
      const used = attemptsUsed + 1;
      setAttemptsUsed(used);
      setLoading(false);
      setOtp("");
      const remaining = MAX_OTP_ATTEMPTS - used;
      if (remaining <= 0) {
        setLocked(true);
        toast.error("Too many incorrect attempts · please use a different number");
      } else {
        toast.error(
          `Invalid code · ${remaining} attempt${remaining === 1 ? "" : "s"} remaining`,
        );
      }
    }, 700);
  };

  const useDifferentNumber = () => {
    setStep("form");
    setOtp("");
    setAttemptsUsed(0);
    setLocked(false);
    setSecondsLeft(0);
    if (intervalRef.current) window.clearInterval(intervalRef.current);
  };

  const resend = () => {
    if (secondsLeft > 0 || locked) return;
    setAttemptsUsed(0);
    setOtp("");
    startTimer();
    toast.success(`New code sent to ${dialCode} ${phone}`);
  };

  const handleGoogleSignup = () => {
    setGoogleLoading(true);
    setTimeout(() => { setGoogleLoading(false); setGoogleOpen(true); }, 700);
  };

  const completeProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setGoogleOpen(false);
      toast.success(`Welcome ${googleIdentity.name.split(" ")[0]} · workspace ready`);
      navigate(`/${role}`);
    }, 600);
  };

  const roles = [
    { id: "owner" as const, icon: Code2, title: "API Owner", desc: "Build, publish & monetize APIs" },
    { id: "consumer" as const, icon: User, title: "Consumer", desc: "Discover and integrate APIs" },
  ];

  // -------- OTP STEP --------
  if (step === "otp") {
    return (
      <AuthLayout
        title="Verify your mobile number"
        subtitle={<>We sent a 6-digit code to <span className="mono text-foreground font-medium">{dialCode} {phone}</span>. Enter it below to finish creating your account.</> as any}
        footer={
          <button onClick={useDifferentNumber} className="inline-flex items-center gap-1.5 hover:text-foreground">
            <ArrowLeft className="h-3.5 w-3.5" /> Use a different number
          </button>
        }
      >
        <form onSubmit={verifyOtp} className="space-y-5">
          {/* Locked banner — replaces the security note when out of attempts */}
          {locked ? (
            <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 flex items-start gap-2.5">
              <AlertTriangle className="h-4 w-4 text-destructive mt-0.5 shrink-0" />
              <div className="text-[11px] text-destructive leading-relaxed">
                <span className="font-semibold">Verification locked.</span> You've used all {MAX_OTP_ATTEMPTS} attempts for this number.
                For your security, please use a different mobile number to continue.
              </div>
            </div>
          ) : (
            <div className="rounded-lg border border-border bg-muted/40 p-3 flex items-start gap-2.5">
              <ShieldCheck className="h-4 w-4 text-primary mt-0.5 shrink-0" />
              <div className="text-[11px] text-muted-foreground leading-relaxed">
                For your security, codes expire in 10 minutes. Never share this code with anyone — MeterFlow staff will never ask for it.
              </div>
            </div>
          )}

          <div className={cn("flex justify-center pt-1", locked && "opacity-50 pointer-events-none")}>
            <InputOTP maxLength={6} value={otp} onChange={setOtp} autoFocus disabled={locked}>
              <InputOTPGroup>
                {[0,1,2,3,4,5].map((i) => (
                  <InputOTPSlot key={i} index={i} className="h-12 w-12 text-lg" />
                ))}
              </InputOTPGroup>
            </InputOTP>
          </div>

          {/* Attempts pip indicator + counter */}
          {!locked && (
            <div className="flex items-center justify-center gap-3 text-[11px]">
              <div className="flex items-center gap-1">
                {Array.from({ length: MAX_OTP_ATTEMPTS }).map((_, i) => (
                  <span
                    key={i}
                    className={cn(
                      "h-1.5 w-5 rounded-full transition-colors",
                      i < attemptsUsed
                        ? attemptsLeft <= 1 ? "bg-destructive" : "bg-warning"
                        : "bg-muted",
                    )}
                  />
                ))}
              </div>
              <span className={cn(
                "text-muted-foreground tabular-nums",
                attemptsLeft <= 1 && "text-destructive font-medium",
              )}>
                {attemptsUsed === 0
                  ? <>{MAX_OTP_ATTEMPTS} attempts allowed</>
                  : <>{attemptsLeft} attempt{attemptsLeft === 1 ? "" : "s"} remaining</>}
              </span>
            </div>
          )}

          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">
              {secondsLeft > 0
                ? <>Resend in <span className="mono text-foreground font-medium">00:{secondsLeft.toString().padStart(2, "0")}</span></>
                : "Didn't get the code?"}
            </span>
            <button
              type="button"
              onClick={resend}
              disabled={secondsLeft > 0 || locked}
              className={cn(
                "font-medium transition-colors",
                (secondsLeft > 0 || locked) ? "text-muted-foreground cursor-not-allowed" : "text-primary hover:underline",
              )}
            >
              Resend code
            </button>
          </div>

          {locked ? (
            <Button type="button" onClick={useDifferentNumber} className="w-full h-10">
              Use a different number
            </Button>
          ) : (
            <Button type="submit" disabled={loading || otp.length < 6} className="w-full h-10">
              {loading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Verifying…</> : "Verify & create account"}
            </Button>
          )}

          {!locked && (
            <button
              type="button"
              onClick={() => setOtp(VALID_DEMO_OTP)}
              className="block w-full text-center text-[11px] text-muted-foreground hover:text-foreground"
            >
              Demo · use code <span className="mono text-foreground">{VALID_DEMO_OTP}</span>
            </button>
          )}
        </form>
      </AuthLayout>
    );
  }

  // -------- FORM STEP --------
  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start metering APIs in under 2 minutes. No credit card required."
      footer={<>Already have an account? <Link to="/login" className="text-primary font-medium hover:underline">Sign in</Link></>}
    >
      <form onSubmit={submitForm} className="space-y-4">
        <GoogleButton
          label={googleLoading ? "Connecting to Google…" : "Sign up with Google"}
          onClick={handleGoogleSignup}
        />

        <div className="relative my-5">
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-border" /></div>
          <div className="relative flex justify-center text-[11px] uppercase tracking-wider"><span className="bg-background px-2 text-muted-foreground">or with email</span></div>
        </div>

        <div className="space-y-1.5">
          <Label>I'm joining as</Label>
          <div className="grid grid-cols-2 gap-3">
            {roles.map((r) => {
              const Icon = r.icon;
              const active = role === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRole(r.id)}
                  className={cn(
                    "relative text-left rounded-lg border p-3 transition-all",
                    active ? "border-primary bg-primary/5 shadow-glow" : "border-border hover:border-border/80 hover:bg-muted/40",
                  )}
                >
                  <div className="flex items-start justify-between">
                    <Icon className={cn("h-5 w-5", active ? "text-primary" : "text-muted-foreground")} />
                    {active && <Check className="h-4 w-4 text-primary" />}
                  </div>
                  <div className="mt-2 text-sm font-medium">{r.title}</div>
                  <div className="text-[11px] text-muted-foreground">{r.desc}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" placeholder="Jane Doe" required className="h-10" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">Work email</Label>
          <Input id="email" type="email" placeholder="jane@company.com" required className="h-10" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

        {/* Mobile number with country dial-code selector */}
        <div className="space-y-1.5">
          <Label htmlFor="phone">Mobile number</Label>
          <div className="flex gap-2">
            <div className="relative">
              <select
                value={dialCode}
                onChange={(e) => setDialCode(e.target.value)}
                aria-label="Country code"
                className="h-10 appearance-none rounded-md border border-input bg-background pl-3 pr-7 text-sm font-medium mono focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring"
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c.code} value={c.code}>{c.label} {c.code}</option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground text-[10px]">▼</span>
            </div>
            <div className="relative flex-1">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="phone"
                type="tel"
                inputMode="tel"
                placeholder="555 123 4567"
                required
                className="h-10 pl-9 mono"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/[^\d\s-]/g, ""))}
              />
            </div>
          </div>
          <p className="text-[11px] text-muted-foreground">We'll text you a 6-digit code to confirm it's really you.</p>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" placeholder="At least 10 characters" required className="h-10" />
          <div className="flex gap-1 pt-1">
            <span className="h-1 flex-1 rounded bg-success" />
            <span className="h-1 flex-1 rounded bg-success" />
            <span className="h-1 flex-1 rounded bg-warning" />
            <span className="h-1 flex-1 rounded bg-muted" />
          </div>
        </div>

        <Button type="submit" disabled={loading} className="w-full h-10 mt-2">
          {loading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Sending verification code…</> : "Send verification code"}
        </Button>

        <p className="text-[11px] text-center text-muted-foreground leading-relaxed">
          By continuing, you agree to our <a className="underline">Terms</a> and <a className="underline">Privacy Policy</a>.
        </p>
      </form>

      {/* Google → complete profile dialog */}
      <Dialog open={googleOpen} onOpenChange={setGoogleOpen}>
        <DialogContent className="sm:max-w-[460px]">
          <DialogHeader>
            <DialogTitle>Complete your profile</DialogTitle>
            <DialogDescription>
              We pulled your basics from Google. Just a few more details to finish setting up your workspace.
            </DialogDescription>
          </DialogHeader>

          <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/40 p-3">
            <Avatar className="h-10 w-10">
              <AvatarFallback className="bg-primary text-primary-foreground text-sm font-semibold">
                {googleIdentity.initials}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <div className="text-sm font-medium truncate">{googleIdentity.name}</div>
              <div className="text-xs text-muted-foreground truncate">{googleIdentity.email}</div>
            </div>
            <span className="ml-auto text-[10px] uppercase tracking-wider text-success font-semibold">Verified</span>
          </div>

          <form onSubmit={completeProfile} className="space-y-4">
            <div className="space-y-1.5">
              <Label>I'm joining as</Label>
              <div className="grid grid-cols-2 gap-3">
                {roles.map((r) => {
                  const Icon = r.icon;
                  const active = role === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRole(r.id)}
                      className={cn(
                        "relative text-left rounded-lg border p-3 transition-all",
                        active ? "border-primary bg-primary/5 shadow-glow" : "border-border hover:border-border/80 hover:bg-muted/40",
                      )}
                    >
                      <div className="flex items-start justify-between">
                        <Icon className={cn("h-5 w-5", active ? "text-primary" : "text-muted-foreground")} />
                        {active && <Check className="h-4 w-4 text-primary" />}
                      </div>
                      <div className="mt-2 text-sm font-medium">{r.title}</div>
                      <div className="text-[11px] text-muted-foreground">{r.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="g-company">Company</Label>
                <Input id="g-company" placeholder="Acme Inc." required className="h-10" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="g-role">Job title</Label>
                <Input id="g-role" placeholder="Engineer" required className="h-10" />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="g-team">Team size</Label>
              <Input id="g-team" placeholder="e.g. 1–10" required className="h-10" />
            </div>

            <DialogFooter className="gap-2 sm:gap-2">
              <Button type="button" variant="ghost" onClick={() => setGoogleOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={loading}>
                {loading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Finishing…</> : "Finish setup"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </AuthLayout>
  );
};

export default Signup;
