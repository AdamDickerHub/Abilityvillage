/**
 * LegacyLoginModal
 *
 * Allows existing specialneeds.help users to sign in with their existing
 * email and password without creating a new account. On success the server
 * issues an Ability Village session cookie and the page reloads into the
 * authenticated state.
 */
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Eye, EyeOff, ArrowRight, Info } from "lucide-react";

interface LegacyLoginModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Called after a successful login so the parent can invalidate auth state */
  onSuccess?: () => void;
}

export default function LegacyLoginModal({
  open,
  onOpenChange,
  onSuccess,
}: LegacyLoginModalProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const legacyLogin = trpc.auth.legacyLogin.useMutation({
    onSuccess: (data) => {
      // Session cookie has been set server-side. Invalidate auth state and
      // reload so the full app reflects the new session.
      if (onSuccess) onSuccess();
      // Hard reload to pick up the new session cookie across all pages.
      window.location.reload();
    },
    onError: (err) => {
      setErrorMsg(err.message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!email.trim() || !password) return;
    legacyLogin.mutate({ email: email.trim(), password });
  };

  const handleClose = (nextOpen: boolean) => {
    if (!legacyLogin.isPending) {
      onOpenChange(nextOpen);
      if (!nextOpen) {
        setEmail("");
        setPassword("");
        setErrorMsg(null);
      }
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            Sign in with your specialneeds.help account
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground leading-relaxed">
            If you had an account on specialneeds.help, enter your email and
            password below to continue on Ability Village — no new account needed.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          {/* Info banner */}
          <Alert className="border-blue-200 bg-blue-50 dark:bg-blue-950/30 dark:border-blue-800">
            <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <AlertDescription className="text-blue-800 dark:text-blue-300 text-xs leading-relaxed">
              Ability Village is the new home for the specialneeds.help community.
              Your existing email and password work here directly.
            </AlertDescription>
          </Alert>

          {/* Error */}
          {errorMsg && (
            <Alert variant="destructive">
              <AlertDescription className="text-sm">{errorMsg}</AlertDescription>
            </Alert>
          )}

          {/* Email */}
          <div className="space-y-1.5">
            <Label htmlFor="legacy-email" className="text-sm font-medium">
              Email address
            </Label>
            <Input
              id="legacy-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={legacyLogin.isPending}
              required
              className="h-10"
            />
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <Label htmlFor="legacy-password" className="text-sm font-medium">
              Password
            </Label>
            <div className="relative">
              <Input
                id="legacy-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Your specialneeds.help password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={legacyLogin.isPending}
                required
                className="h-10 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
                tabIndex={-1}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            className="w-full h-10 gap-2"
            disabled={legacyLogin.isPending || !email || !password}
          >
            {legacyLogin.isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Signing in…
              </>
            ) : (
              <>
                Sign in
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>

          {/* Divider + new user prompt */}
          <div className="relative my-2">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                New to Ability Village?
              </span>
            </div>
          </div>

          <p className="text-center text-sm text-muted-foreground">
            Use the main{" "}
            <button
              type="button"
              className="text-primary underline underline-offset-2 hover:no-underline font-medium"
              onClick={() => {
                handleClose(false);
                // Trigger Manus OAuth login
                import("@/const").then(({ startLogin }) => startLogin());
              }}
            >
              Sign in with Manus
            </button>{" "}
            button to create a new account.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
