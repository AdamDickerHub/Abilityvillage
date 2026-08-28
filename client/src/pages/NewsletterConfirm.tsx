import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { CheckCircle2, MailCheck, XCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc";

type ConfirmationState = "loading" | "confirmed" | "invalid" | "error";

export default function NewsletterConfirm() {
  const [location] = useLocation();
  const token = new URLSearchParams(location.split("?")[1] ?? "").get("token") ?? "";
  const [state, setState] = useState<ConfirmationState>(token ? "loading" : "invalid");
  const attemptedToken = useRef<string | null>(null);
  const confirm = trpc.newsletter.confirm.useMutation({
    onSuccess: (result) => setState(result.success ? "confirmed" : "invalid"),
    onError: () => setState("error"),
  });

  useEffect(() => {
    if (!token || attemptedToken.current === token) return;
    attemptedToken.current = token;
    confirm.mutate({ token });
  }, [confirm, token]);

  const panel = state === "confirmed"
    ? { icon: <CheckCircle2 className="h-11 w-11 text-teal-700" />, title: "You’re subscribed", message: "Your email is confirmed. You will receive the Ability Village updates you selected.", tone: "border-teal-100 bg-teal-50" }
    : state === "loading"
      ? { icon: <MailCheck className="h-11 w-11 animate-pulse text-teal-700" />, title: "Confirming your subscription", message: "Please wait while we securely confirm your email address.", tone: "border-teal-100 bg-white" }
      : state === "error"
        ? { icon: <XCircle className="h-11 w-11 text-orange-700" />, title: "We could not confirm your subscription", message: "Please try the link again or contact info@abilityvillage.com for help.", tone: "border-orange-100 bg-orange-50" }
        : { icon: <XCircle className="h-11 w-11 text-slate-600" />, title: "This confirmation link is no longer active", message: "It may have been used already or may be incomplete. You can subscribe again below.", tone: "border-slate-200 bg-white" };

  return <div className="flex min-h-screen flex-col bg-[oklch(0.98_0.01_240)]"><Header /><main className="flex-1 pt-[88px]"><section className="container flex min-h-[460px] items-center justify-center py-16"><div className={`w-full max-w-xl rounded-3xl border p-8 text-center shadow-sm ${panel.tone}`} role="status" aria-live="polite"><div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm">{panel.icon}</div><p className="mt-6 text-xs font-bold uppercase tracking-[0.15em] text-teal-700">Ability Village newsletter</p><h1 className="mt-2 text-3xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>{panel.title}</h1><p className="mx-auto mt-4 max-w-md leading-7 text-slate-600">{panel.message}</p>{state !== "loading" && <div className="mt-7 flex flex-wrap justify-center gap-3"><Link href="/" className="rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white">Return home</Link><Link href="/podcasts" className="rounded-xl border border-teal-200 bg-white px-5 py-3 text-sm font-bold text-teal-800">Explore podcasts</Link></div>}</div></section></main><Footer /></div>;
}
