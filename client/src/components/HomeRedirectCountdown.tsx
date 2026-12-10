import { useEffect, useState } from "react";

const REDIRECT_SECONDS = 5;

/** Only for confirmed missing pages: sends the visitor home after a visible, cancellable countdown. */
export default function HomeRedirectCountdown() {
  const [secondsLeft, setSecondsLeft] = useState(REDIRECT_SECONDS);
  const [stayed, setStayed] = useState(false);

  useEffect(() => {
    if (stayed) return;
    if (secondsLeft <= 0) {
      window.location.replace("/");
      return;
    }
    const timer = window.setTimeout(() => setSecondsLeft(value => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [secondsLeft, stayed]);

  return (
    <p className="mt-6 text-sm text-slate-600" aria-live="polite">
      {stayed
        ? "You're staying on this page."
        : <>Taking you to the home page in {Math.max(secondsLeft, 0)} second{secondsLeft === 1 ? "" : "s"}. <button type="button" onClick={() => setStayed(true)} className="font-semibold text-teal-800 underline underline-offset-2 hover:text-teal-950">Stay on this page</button></>}
    </p>
  );
}
