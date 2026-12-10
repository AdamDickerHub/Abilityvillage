import { createElement, lazy, type ComponentType } from "react";

/**
 * React.lazy with a preload() that, once resolved, renders the component directly
 * (no Suspense). Lets rarely needed parts load separately while tests and
 * synchronous renderers can still load them up front.
 */
export function lazyWithPreload<P extends object>(factory: () => Promise<{ default: ComponentType<P> }>) {
  let loaded: ComponentType<P> | null = null;
  let pending: Promise<ComponentType<P>> | null = null;
  const load = () => (pending ??= factory().then(module => (loaded = module.default)));
  const Lazy = lazy(() => load().then(component => ({ default: component })));
  const Component = (props: P) => createElement((loaded ?? Lazy) as ComponentType<P>, props);
  Component.preload = load;
  return Component;
}
