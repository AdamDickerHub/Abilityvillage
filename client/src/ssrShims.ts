// Server-render shims: empty, in-memory stand-ins for browser storage so
// components that read saved preferences during render get "nothing saved".
class MemoryStorage {
  private map = new Map<string, string>();
  get length() { return this.map.size; }
  key(index: number) { return Array.from(this.map.keys())[index] ?? null; }
  getItem(key: string) { return this.map.get(key) ?? null; }
  setItem(key: string, value: string) { this.map.set(key, String(value)); }
  removeItem(key: string) { this.map.delete(key); }
  clear() { this.map.clear(); }
}
const g = globalThis as Record<string, unknown>;
if (typeof g.localStorage === "undefined") g.localStorage = new MemoryStorage();
if (typeof g.sessionStorage === "undefined") g.sessionStorage = new MemoryStorage();
