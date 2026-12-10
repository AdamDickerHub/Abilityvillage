export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

// Send the visitor to the site's sign-in page, returning them afterwards.
// Call this from an event handler, not during render.
export const startLogin = (returnTo = "/account") => {
  const safeReturnTo = returnTo.startsWith("/") && !returnTo.startsWith("//") ? returnTo : "/account";
  window.location.href = `/login?next=${encodeURIComponent(safeReturnTo)}`;
};
