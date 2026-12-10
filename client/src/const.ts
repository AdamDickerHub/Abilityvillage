export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

// Start sign-in with the U-Suite account. The server hands over to u-suite.app,
// which returns the person to /sso with a one-time ticket. Call this from an
// event handler, not during render.
export const startLogin = (returnTo = "/account") => {
  const safeReturnTo = returnTo.startsWith("/") && !returnTo.startsWith("//") ? returnTo : "/account";
  window.location.href = `/api/sso/start?returnTo=${encodeURIComponent(safeReturnTo)}`;
};
