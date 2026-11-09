import { useSyncExternalStore } from "react";
import {
  parseAcademyProgress,
  VETERANS_ACADEMY_PROGRESS_KEY,
} from "@shared/veteransAcademy";

export const VETERANS_ACADEMY_PROGRESS_EVENT = "abilityvillage:academy-progress-change";

type ProgressMode = "off" | "saved" | "session";
interface ProgressSnapshot {
  enabled: boolean;
  explored: number[];
  mode: ProgressMode;
  status: string;
  removalFailed: boolean;
}

const OFF: ProgressSnapshot = {
  enabled: false,
  explored: [],
  mode: "off",
  status: "Progress is off. Nothing is saved unless you choose to enable it.",
  removalFailed: false,
};
// This store contains module numbers only. It survives client-side navigation,
// but session-only marks disappear on reload. No learner input enters the store.
let snapshot = OFF;
let initialized = false;
let dispatching = false;
const listeners = new Set<() => void>();

function sameProgress(a: ProgressSnapshot, b: ProgressSnapshot) {
  return a.enabled === b.enabled && a.mode === b.mode &&
    a.removalFailed === b.removalFailed &&
    a.explored.length === b.explored.length &&
    a.explored.every((id, index) => id === b.explored[index]);
}

function publish(next: ProgressSnapshot, signal = true) {
  snapshot = next;
  initialized = true;
  listeners.forEach(listener => listener());
  if (signal && typeof window !== "undefined") {
    // A signal only: no quiz answers, prompts, plan fields, or personal data.
    dispatching = true;
    try {
      window.dispatchEvent(new Event(VETERANS_ACADEMY_PROGRESS_EVENT));
    } finally {
      dispatching = false;
    }
  }
}

function readStorage(): ProgressSnapshot {
  if (typeof window === "undefined") return OFF;
  try {
    const raw = window.localStorage.getItem(VETERANS_ACADEMY_PROGRESS_KEY);
    if (raw === null) return OFF;
    const explored = parseAcademyProgress(raw);
    if (explored === null) {
      return {
        ...OFF,
        status: "Saved progress could not be read and has been ignored. Progress is off; enable it to start a new list, or remove this Academy's saved data.",
      };
    }
    return {
      enabled: true,
      explored,
      mode: "saved",
      status: "Browser progress is on. Only your self-reported explored module numbers are saved on this device.",
      removalFailed: false,
    };
  } catch {
    return {
      ...OFF,
      status: "Browser storage is unavailable. Progress is off. If you enable it, marks can be kept for this tab session only.",
    };
  }
}

function refreshStorage(force = false) {
  // Do not turn session-only consent into persistent saving, or reload a key
  // whose deletion failed. A real cross-tab storage event can still update it.
  if (!force && initialized && (snapshot.mode === "session" || snapshot.removalFailed)) return;
  const next = readStorage();
  if (!initialized || !sameProgress(snapshot, next) ||
      (!snapshot.enabled && snapshot.status === OFF.status && next.status !== OFF.status)) {
    publish(next, false);
  }
  initialized = true;
}

function onStorage(event: StorageEvent) {
  if (event.key !== VETERANS_ACADEMY_PROGRESS_KEY && event.key !== null) return;
  try {
    if (event.storageArea && event.storageArea !== window.localStorage) return;
  } catch {
    // The guarded read below will explain unavailable storage.
  }
  refreshStorage(true);
}

function onLocalSignal() {
  if (!dispatching) refreshStorage();
}

function subscribe(listener: () => void) {
  const first = listeners.size === 0;
  listeners.add(listener);
  if (first && typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
    window.addEventListener(VETERANS_ACADEMY_PROGRESS_EVENT, onLocalSignal);
    refreshStorage();
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(VETERANS_ACADEMY_PROGRESS_EVENT, onLocalSignal);
    }
  };
}

function sessionSnapshot(explored: number[], status: string): ProgressSnapshot {
  return { enabled: true, explored, mode: "session", status, removalFailed: false };
}

function enable() {
  if (snapshot.enabled) return;
  // This is the only path that creates a progress key. An empty numeric array
  // itself is opt-in; no separate consent flag is ever stored.
  try {
    window.localStorage.setItem(VETERANS_ACADEMY_PROGRESS_KEY, JSON.stringify([]));
    publish({
      enabled: true,
      explored: [],
      mode: "saved",
      status: "Progress enabled. Only module numbers will be saved in this browser when you mark a module explored.",
      removalFailed: false,
    });
  } catch {
    publish(sessionSnapshot([], "Browser saving is unavailable. Progress is enabled for this tab session only and will be lost on reload. Earlier saved data, if any, may remain on this device."));
  }
}

function removeProgress(reset: boolean) {
  try {
    // Never clear localStorage or remove any other site's key.
    window.localStorage.removeItem(VETERANS_ACADEMY_PROGRESS_KEY);
    publish({
      ...OFF,
      status: reset
        ? "Explored marks reset and this Academy's saved progress removed. Progress is now off; enable it again if you wish."
        : "Progress disabled and this Academy's saved data removed. No more marks will be saved.",
    });
  } catch {
    publish({
      ...OFF,
      removalFailed: true,
      status: "Progress is off and this tab's marks have been cleared, but browser storage blocked removal. Previously saved Academy data may remain and reappear after reload. Retry removal when storage is available, or remove this Academy's key in your browser settings.",
    });
  }
}

function setExplored(id: number, explored: boolean) {
  if (!snapshot.enabled || !Number.isInteger(id) || id < 1 || id > 8) return;
  let current = snapshot;
  if (current.mode === "saved") {
    try {
      const raw = window.localStorage.getItem(VETERANS_ACADEMY_PROGRESS_KEY);
      const saved = parseAcademyProgress(raw);
      // Another tab may have opted out. Never recreate its key automatically.
      if (saved === null) {
        publish({ ...OFF, status: "Saved progress was removed or became unreadable. Progress is now off. Enable it again before marking a module." });
        return;
      }
      current = { ...current, explored: saved };
    } catch {
      current = sessionSnapshot(current.explored, "Browser saving is unavailable. Marks are now this-session-only; earlier browser data may remain.");
    }
  }
  const numbers = explored
    ? Array.from(new Set([...current.explored, id])).sort((a, b) => a - b)
    : current.explored.filter(value => value !== id);
  const action = explored ? `Module ${id} marked explored by you.` : `Module ${id}'s explored mark removed.`;
  if (current.mode === "session") {
    publish(sessionSnapshot(numbers, `${action} This-session-only: these marks will be lost on reload. Earlier saved browser data, if any, may remain.`));
    return;
  }
  try {
    window.localStorage.setItem(VETERANS_ACADEMY_PROGRESS_KEY, JSON.stringify(numbers));
    publish({ ...current, explored: numbers, status: `${action} Only module numbers are saved in this browser; this is not official course completion.` });
  } catch {
    publish(sessionSnapshot(numbers, `${action} Browser saving failed. Your current marks are this-session-only and will be lost on reload. Earlier saved marks may remain on this device.`));
  }
}

export function useVeteransAcademyProgress() {
  const state = useSyncExternalStore(subscribe, () => snapshot, () => OFF);
  return {
    ...state,
    enable,
    disable: () => removeProgress(false),
    reset: () => removeProgress(true),
    markExplored: (id: number) => setExplored(id, true),
    unmarkExplored: (id: number) => setExplored(id, false),
  };
}
