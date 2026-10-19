import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { CheckCircle2, Loader2, MailCheck, XCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { trpc } from "@/lib/trpc";

type State = "loading" | "confirmed" | "invalid" | "error";

export default function MemberSignupConfirm() {
  const [location] = useLocation();
  const token = new URLSearchParams(location.split("?")[1] ?? "").get("token") ?? "";
  const [state, setState] = useState<State>(token ? "loading" : "invalid");
  const attempted = useRef<string | null>(null);
  const confirm = trpc.memberSignup.confirm.useMutation({ onSuccess: result => setState(result.success ? "confirmed" : "invalid"), onError: () => setState("error") });

  useEffect(() => {
    if (!token || attempted.current === token) return;
    attempted.current = token;
    confirm.mutate({ token });
  }, [confirm, token]);

  const content = state === "confirmed"
    ? { icon: <CheckCircle2 className="h-10 w-10 text-teal-700" />, title: "Your email is confirmed", text: "Your private Ability Village request is now available to the team for review. A confirmation does not create an account or public profile.", tone: "border-teal-100 bg-teal-50" }
    : state === "loading"
      ? { icon: <Loader2 className="h-10 w-10 animate-spin text-teal-700" />, title: "Confirming your email", text: "Please wait while we confirm your request.", tone: "border-teal-100 bg-white" }
      : state === "error"
        ? { icon: <XCircle className="h-10 w-10 text-orange-700" />, title: "We could not confirm your email", text: "Please try the confirmation link again or send a new request.", tone: "border-orange-100 bg-orange-50" }
        : { icon: <XCircle className="h-10 w-10 text-slate-600" />, title: "This confirmation link is not active", text: "The link may have expired or already been used. You can send a new request below.", tone: "border-slate-200 bg-white" };

  return <div className="flex min-h-screen flex-col bg-slate-50"><SEO title="Confirm Ability Village Request" description="Confirm your private Ability Village signup request." url="/signup/confirm" noindex /><Header /><main className="flex flex-1 items-center justify-center px-4 pt-[88px]"><section className={`w-full max-w-xl border p-8 text-center shadow-sm ${content.tone}`} role="status" aria-live="polite"><span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm">{content.icon}</span><p className="mt-6 text-xs font-bold uppercase tracking-[.15em] text-teal-700">Ability Village request</p><h1 className="mt-2 font-serif text-3xl font-bold text-slate-950">{content.title}</h1><p className="mx-auto mt-4 max-w-md leading-relaxed text-slate-600">{content.text}</p>{state !== "loading" && <div className="mt-7 flex flex-wrap justify-center gap-3"><Link href="/" className="rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white">Return home</Link><Link href="/signup" className="rounded-xl border border-teal-200 bg-white px-5 py-3 text-sm font-bold text-teal-800">Send a request</Link></div>}</section></main><Footer /></div>;
}
