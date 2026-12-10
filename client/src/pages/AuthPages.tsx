import { useId, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "wouter";
import { CheckCircle2, Eye, EyeOff, Loader2, LockKeyhole, MailCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import HoneypotField from "@/components/forms/HoneypotField";

// Site-owned sign-in pages: /login, /signup, /forgot, /reset. All noindex.

type ApiResult = { ok?: boolean; error?: string; message?: string; code?: string; field?: string; next?: string };

async function post(path: string, body: Record<string, unknown>): Promise<{ status: number; data: ApiResult }> {
  try {
    const response = await fetch(path, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = (await response.json().catch(() => ({}))) as ApiResult;
    return { status: response.status, data };
  } catch {
    return { status: 0, data: { error: "We couldn't reach Ability Village. Check your connection and try again." } };
  }
}

function query(name: string) {
  if (typeof window === "undefined") return "";
  return new URLSearchParams(window.location.search).get(name) ?? "";
}

function safeNext(value: string) {
  return value.startsWith("/") && !value.startsWith("//") ? value : "/account";
}

function Shell({ title, description, path, heading, intro, children }: { title: string; description: string; path: string; heading: string; intro: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[oklch(0.98_0.02_80)]">
      <SEO title={title} description={description} url={path} noindex />
      <Header />
      <main id="main-content" className="px-4 pb-16 pt-[112px]">
        <div className="mx-auto w-full max-w-md">
          <h1 className="font-serif text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">{heading}</h1>
          <p className="mt-3 text-base leading-7 text-slate-700">{intro}</p>
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">{children}</div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

const inputClass = "mt-2 w-full rounded-xl border border-slate-300 px-3 py-3 text-base text-slate-900 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100";

function Field({ label, type = "text", value, onChange, autoComplete, error, hint }: { label: string; type?: string; value: string; onChange: (value: string) => void; autoComplete?: string; error?: string; hint?: string }) {
  const id = useId();
  const [shown, setShown] = useState(false);
  const isPassword = type === "password";
  const describedBy = [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="text-sm font-bold text-slate-800">{label}</label>
      <div className="relative">
        <input id={id} type={isPassword && shown ? "text" : type} value={value} onChange={event => onChange(event.target.value)} autoComplete={autoComplete} required aria-invalid={Boolean(error)} aria-describedby={describedBy} className={`${inputClass} ${isPassword ? "pr-12" : ""} ${error ? "border-rose-500" : ""}`} />
        {isPassword && (
          <button type="button" onClick={() => setShown(value => !value)} className="absolute right-2 top-[14px] rounded-lg p-2 text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600" aria-label={shown ? "Hide password" : "Show password"} aria-pressed={shown}>
            {shown ? <EyeOff className="h-5 w-5" aria-hidden="true" /> : <Eye className="h-5 w-5" aria-hidden="true" />}
          </button>
        )}
      </div>
      {hint && <p id={`${id}-hint`} className="mt-1.5 text-sm text-slate-600">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-rose-700">{error}</p>}
    </div>
  );
}

function Alert({ tone, children }: { tone: "error" | "info"; children: ReactNode }) {
  return <p role={tone === "error" ? "alert" : "status"} className={`rounded-xl border-l-4 px-4 py-3 text-sm font-semibold ${tone === "error" ? "border-rose-600 bg-rose-50 text-rose-900" : "border-teal-700 bg-teal-50 text-teal-950"}`}>{children}</p>;
}

function SubmitButton({ busy, children }: { busy: boolean; children: ReactNode }) {
  return (
    <button type="submit" disabled={busy} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-base font-bold text-white transition hover:bg-teal-800 focus:outline-none focus:ring-4 focus:ring-teal-200 disabled:opacity-60">
      {busy ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : <LockKeyhole className="h-5 w-5" aria-hidden="true" />}
      {children}
    </button>
  );
}

function Sent({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <div className="py-4 text-center" role="status">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-100 text-teal-800"><MailCheck className="h-7 w-7" aria-hidden="true" /></span>
      <h2 className="mt-5 font-serif text-2xl font-bold text-slate-950">{heading}</h2>
      <div className="mt-3 leading-7 text-slate-700">{children}</div>
    </div>
  );
}

export function LoginPage() {
  const next = useMemo(() => safeNext(query("next")), []);
  const linkError = useMemo(() => query("error") === "link", []);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(linkError ? "That link has expired or was already used. Sign in, or request a new link." : "");
  const [info, setInfo] = useState("");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    setInfo("");
    const { status, data } = await post("/api/auth/login", { email, password, next });
    setBusy(false);
    if (status === 200 && data.ok) {
      window.location.assign(safeNext(data.next ?? next));
      return;
    }
    if (data.code === "password_setup_sent" || data.code === "verify_sent") setInfo(data.error ?? "");
    else setError(data.error ?? "Sign-in failed. Please try again.");
  };

  return (
    <Shell title="Sign in" description="Sign in to your Ability Village account." path="/login" heading="Sign in" intro="Welcome back. Sign in to see your saved tools, listings and plans.">
      <form onSubmit={submit} noValidate className="space-y-5">
        {error && <Alert tone="error">{error}</Alert>}
        {info && <Alert tone="info">{info}</Alert>}
        <Field label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" />
        <Field label="Password" type="password" value={password} onChange={setPassword} autoComplete="current-password" />
        <div className="text-right text-sm"><Link href="/forgot" className="font-semibold text-teal-800 underline underline-offset-4">Forgot your password?</Link></div>
        <SubmitButton busy={busy}>{busy ? "Signing in…" : "Sign in"}</SubmitButton>
        <p className="text-center text-sm text-slate-700">New to Ability Village? <Link href="/signup" className="font-semibold text-teal-800 underline underline-offset-4">Create a free account</Link></p>
        <p className="rounded-xl bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700">Had an account before? Sign in with the same email. We'll email you a link to set a new password, and everything you saved is still here.</p>
      </form>
    </Shell>
  );
}

export function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [websiteConfirm, setWebsiteConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<{ message: string; field?: string } | null>(null);
  const [sent, setSent] = useState("");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    const { status, data } = await post("/api/auth/signup", { name, email, password, websiteConfirm });
    setBusy(false);
    if (status === 200 && data.ok) setSent(data.message ?? "Check your email to confirm your address.");
    else setError({ message: data.error ?? "Sign-up failed. Please try again.", field: data.field });
  };

  return (
    <Shell title="Create your free account" description="Create a free Ability Village account to save tools, plans and directory listings." path="/signup" heading="Create your free account" intro="Save tools, plans and directory listings in one place. It's free.">
      {sent ? (
        <Sent heading="Check your email">{sent}</Sent>
      ) : (
        <form onSubmit={submit} noValidate className="relative space-y-5">
          <HoneypotField value={websiteConfirm} onChange={setWebsiteConfirm} />
          {error && !error.field && <Alert tone="error">{error.message}</Alert>}
          <Field label="Your name" value={name} onChange={setName} autoComplete="name" />
          <Field label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" error={error?.field === "email" ? error.message : undefined} />
          <Field label="Password" type="password" value={password} onChange={setPassword} autoComplete="new-password" hint="At least 10 characters. A short phrase is easy to remember." error={error?.field === "password" ? error.message : undefined} />
          <SubmitButton busy={busy}>{busy ? "Creating your account…" : "Create account"}</SubmitButton>
          <p className="text-center text-sm text-slate-700">Already have an account? <Link href="/login" className="font-semibold text-teal-800 underline underline-offset-4">Sign in</Link></p>
          <p className="text-xs leading-5 text-slate-600">By creating an account you agree to our <Link href="/terms" className="underline">Terms</Link> and <Link href="/privacy" className="underline">Privacy Policy</Link>.</p>
        </form>
      )}
    </Shell>
  );
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState("");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    const { status, data } = await post("/api/auth/forgot", { email });
    setBusy(false);
    if (status === 200 && data.ok) setSent(data.message ?? "Check your email.");
    else setError(data.error ?? "Something went wrong. Please try again.");
  };

  return (
    <Shell title="Reset your password" description="Get a link to set or reset your Ability Village password." path="/forgot" heading="Reset your password" intro="Enter the email you use for Ability Village and we'll send you a link to set a new password.">
      {sent ? (
        <Sent heading="Check your email">{sent}</Sent>
      ) : (
        <form onSubmit={submit} noValidate className="space-y-5">
          {error && <Alert tone="error">{error}</Alert>}
          <Field label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" />
          <SubmitButton busy={busy}>{busy ? "Sending…" : "Send me a link"}</SubmitButton>
          <p className="text-center text-sm"><Link href="/login" className="font-semibold text-teal-800 underline underline-offset-4">Back to sign in</Link></p>
        </form>
      )}
    </Shell>
  );
}

export function ResetPasswordPage() {
  const token = useMemo(() => query("token"), []);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (password !== confirm) {
      setError("The two passwords don't match.");
      return;
    }
    setBusy(true);
    setError("");
    const { status, data } = await post("/api/auth/reset", { token, password });
    setBusy(false);
    if (status === 200 && data.ok) {
      setDone(true);
      window.setTimeout(() => window.location.assign(data.next ?? "/account"), 1200);
    } else setError(data.error ?? "Something went wrong. Please try again.");
  };

  return (
    <Shell title="Set a new password" description="Choose a new password for your Ability Village account." path="/reset" heading="Set a new password" intro="Choose a password you haven't used anywhere else.">
      {!token ? (
        <Alert tone="error">This page needs the link from your email. <Link href="/forgot" className="underline">Request a new link</Link>.</Alert>
      ) : done ? (
        <div className="py-4 text-center" role="status"><CheckCircle2 className="mx-auto h-12 w-12 text-teal-700" aria-hidden="true" /><h2 className="mt-4 font-serif text-2xl font-bold text-slate-950">Password saved</h2><p className="mt-2 text-slate-700">You're signed in. Taking you to your account…</p></div>
      ) : (
        <form onSubmit={submit} noValidate className="space-y-5">
          {error && <Alert tone="error">{error}</Alert>}
          <Field label="New password" type="password" value={password} onChange={setPassword} autoComplete="new-password" hint="At least 10 characters." />
          <Field label="Confirm new password" type="password" value={confirm} onChange={setConfirm} autoComplete="new-password" />
          <SubmitButton busy={busy}>{busy ? "Saving…" : "Save password and sign in"}</SubmitButton>
        </form>
      )}
    </Shell>
  );
}
