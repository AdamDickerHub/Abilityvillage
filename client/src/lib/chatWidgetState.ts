/**
 * The uchatbots widget (loaded by the U-Suite kit) lives in its own shadow root. Mirror its open state
 * onto <html class="av-chat-open"> so the page's own floating buttons can step aside on small screens.
 */
export function watchChatWidget(attempt = 0): void {
  if (typeof window === "undefined") return;
  const root = document.getElementById("uchats-widget")?.shadowRoot;
  const launcher = root?.querySelector("button.l");
  if (!root || !launcher) {
    if (attempt < 20) window.setTimeout(() => watchChatWidget(attempt + 1), 1500);
    return;
  }
  const sync = () => document.documentElement.classList.toggle("av-chat-open", launcher.getAttribute("aria-expanded") === "true");
  new MutationObserver(sync).observe(launcher, { attributes: true, attributeFilter: ["aria-expanded"] });
  sync();
}
