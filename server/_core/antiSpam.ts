/** Shared silent honeypot guard for public write endpoints. */
export function isHoneypotTriggered(value: string | undefined | null): boolean {
  return Boolean(value?.trim());
}
