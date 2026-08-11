import { useCallback, useEffect, useState } from "react";

type LocalDraftOptions<T> = {
  key: string;
  initialValue: T;
  isValid?: (value: unknown) => value is T;
};

/** Durable browser-only drafts for sensitive multi-step work. */
export function useLocalDraft<T>({ key, initialValue, isValid }: LocalDraftOptions<T>) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = window.localStorage.getItem(key);
      if (!saved) return initialValue;
      const parsed: unknown = JSON.parse(saved);
      return !isValid || isValid(parsed) ? parsed as T : initialValue;
    } catch {
      return initialValue;
    }
  });
  const [lastSavedAt, setLastSavedAt] = useState<Date | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
        setLastSavedAt(new Date());
      } catch {
        // A full or unavailable localStorage should never interrupt form completion.
      }
    }, 350);
    return () => window.clearTimeout(timer);
  }, [key, value]);

  const clear = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore unavailable storage.
    }
    setValue(initialValue);
    setLastSavedAt(null);
  }, [initialValue, key]);

  return { value, setValue, clear, lastSavedAt };
}
