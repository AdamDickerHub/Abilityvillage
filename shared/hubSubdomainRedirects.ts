/** Only the two approved root entry points redirect; never derive a target from user input. */
export function getHubSubdomainRedirect(hostname: string, pathname: string): string | null {
  if (pathname !== "/") return null;
  const host = hostname.trim().toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");
  if (host === "veterans.abilityvillage.com") return "https://abilityvillage.com/veterans";
  if (host === "caregivers.abilityvillage.com") return "https://abilityvillage.com/caregivers";
  return null;
}
