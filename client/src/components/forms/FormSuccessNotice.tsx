import { CheckCircle2 } from "lucide-react";
import type { ReactNode } from "react";

type FormSuccessNoticeProps = {
  title: string;
  message: string;
  action?: ReactNode;
};

/** Consistent success state for public Ability Village forms. */
export default function FormSuccessNotice({ title, message, action }: FormSuccessNoticeProps) {
  return (
    <div className="rounded-3xl border border-teal-100 bg-gradient-to-br from-teal-50 via-white to-orange-50 px-6 py-12 text-center shadow-sm sm:px-10">
      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-600 shadow-lg shadow-teal-600/20">
        <CheckCircle2 className="h-9 w-9 text-white" aria-hidden="true" />
      </div>
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-teal-700">Submission received</p>
      <h2 className="font-serif text-3xl font-bold text-slate-900">{title}</h2>
      <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-600">{message}</p>
      {action && <div className="mt-7 flex justify-center">{action}</div>}
    </div>
  );
}
