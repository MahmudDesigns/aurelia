"use client";

/**
 * Minimal external stores (no extra dependency) shared across sections:
 * favourites persist to localStorage, comparisons are session-scoped.
 */
import { useSyncExternalStore } from "react";

type Listener = () => void;

function createStore<T extends object>(initial: T) {
  let state = initial;
  const listeners = new Set<Listener>();
  return {
    get: () => state,
    set(patch: Partial<T> | ((s: T) => T)) {
      state = typeof patch === "function" ? (patch as (s: T) => T)(state) : { ...state, ...patch };
      listeners.forEach((l) => l());
    },
    subscribe(l: Listener) {
      listeners.add(l);
      return () => {
        listeners.delete(l);
      };
    },
  };
}

/* ---------------- Saved properties ---------------- */
const FAV_KEY = "aurelia-saved";

export const savedStore = createStore<{ ids: string[]; ready: boolean }>({
  ids: [],
  ready: false,
});

export function hydrateSaved() {
  if (typeof window === "undefined") return;
  try {
    const raw = localStorage.getItem(FAV_KEY);
    savedStore.set({ ids: raw ? (JSON.parse(raw) as string[]) : [], ready: true });
  } catch {
    savedStore.set({ ready: true });
  }
}

export function toggleSaved(id: string) {
  savedStore.set((s) => {
    const ids = s.ids.includes(id) ? s.ids.filter((x) => x !== id) : [...s.ids, id];
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(ids));
    } catch {
      /* storage unavailable — keep in-memory */
    }
    return { ...s, ids };
  });
}

export const useSaved = () => useSyncExternalStore(savedStore.subscribe, savedStore.get, savedStore.get);

/* ---------------- Compare tray (max 3) ---------------- */
export const compareStore = createStore<{ ids: string[] }>({ ids: [] });

export function toggleCompare(id: string) {
  compareStore.set((s) => {
    if (s.ids.includes(id)) return { ...s, ids: s.ids.filter((x) => x !== id) };
    if (s.ids.length >= 3) return s; // hard cap: three plates side by side
    return { ...s, ids: [...s.ids, id] };
  });
}

export const useCompare = () =>
  useSyncExternalStore(compareStore.subscribe, compareStore.get, compareStore.get);

/* ---------------- Theme ---------------- */
export const themeStore = createStore<{ theme: "light" | "dark" }>({ theme: "light" });

export function applyTheme(next: "light" | "dark") {
  document.documentElement.setAttribute("data-theme", next);
  document.documentElement.style.colorScheme = next;
  try {
    localStorage.setItem("aurelia-theme", next);
  } catch {
    /* ignore */
  }
  themeStore.set({ theme: next });
}

export const useTheme = () =>
  useSyncExternalStore(themeStore.subscribe, themeStore.get, themeStore.get);
