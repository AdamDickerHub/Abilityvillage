import { AlertTriangle, ArrowLeft, HeartHandshake, RotateCcw } from "lucide-react";
import { Component, ReactNode, useEffect } from "react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { buildCrashReport, markCrashReported } from "@/lib/crashTelemetry";
import { isChunkLoadError, reloadForFreshChunks } from "@/lib/chunkRecovery";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

function CrashTelemetryReporter({ error }: { error: Error | null }) {
  const reportCrash = trpc.clientTelemetry.reportCrash.useMutation();

  useEffect(() => {
    if (!error) return;
    const report = buildCrashReport("error-boundary", error);
    if (markCrashReported(report)) reportCrash.mutate(report);
  }, [error, reportCrash]);

  return null;
}

/**
 * Global recovery boundary. The public view deliberately never exposes stack
 * traces. It records only a short redacted error summary and route so an
 * administrator can identify recurring faults without receiving visitor data.
 */
class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error) {
    // A script file failed to download: reload once rather than show the error page.
    if (isChunkLoadError(error) && reloadForFreshChunks()) this.setState({ reloading: true } as Partial<State> as State);
  }

  private retry = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  render() {
    if ((this.state as { reloading?: boolean }).reloading) {
      return <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 text-slate-700" role="status" aria-live="polite"><p>Loading the latest version of this page…</p></main>;
    }
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10 text-slate-900">
          <section className="w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10" aria-labelledby="page-recovery-heading">
            <CrashTelemetryReporter error={this.state.error} />
            <div className="border-b border-amber-100 bg-amber-50 px-6 py-5 sm:px-8">
              <div className="flex items-center gap-3 text-amber-900">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-100"><AlertTriangle className="h-6 w-6" aria-hidden="true" /></span>
                <p className="text-xs font-extrabold uppercase tracking-[0.16em]">Page recovery</p>
              </div>
            </div>
            <div className="px-6 py-8 sm:px-8">
              <h1 id="page-recovery-heading" className="font-serif text-3xl font-bold tracking-tight text-slate-950">We couldn’t open this page.</h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600">Your information has not been submitted or changed. Please try again, or return to the Ability Village homepage to continue finding support.</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-500">A private technical alert was recorded without saving your form entries, account details, or the page address parameters.</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={this.retry} className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-teal-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-200"><RotateCcw className="h-4 w-4" aria-hidden="true" />Try again</button>
                <Link href="/" className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-800 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-slate-200"><ArrowLeft className="h-4 w-4" aria-hidden="true" />Go to homepage</Link>
              </div>
              <Link href="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950"><HeartHandshake className="h-4 w-4" aria-hidden="true" />Contact Ability Village support</Link>
            </div>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
