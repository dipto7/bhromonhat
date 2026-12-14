"use client";
import { useSyncExternalStore } from "react";

// Tiny localStorage-backed store for saved & compare lists (no setState-in-effect, SSR safe).
type State = { saved: string[]; compare: string[] };

const DEFAULT: State = {
  saved: ["coxs-bazar-standard", "saint-martin-escape", "sylhet-tea-ratargul", "sundarbans-boat-safari"],
  compare: ["coxs-bazar-standard", "coxs-bazar-inani", "coxs-bazar-family"],
};

let state: State = DEFAULT;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem("bh-store");
    if (raw) state = { ...DEFAULT, ...JSON.parse(raw) };
  } catch {}
}

function set(next: State) {
  state = next;
  try { localStorage.setItem("bh-store", JSON.stringify(state)); } catch {}
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const getSnapshot = () => { load(); return state; };
const getServerSnapshot = () => DEFAULT;

export function StoreProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export function useStore() {
  const s = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return {
    saved: s.saved,
    compare: s.compare,
    toggleSave: (x: string) => set({ ...state, saved: state.saved.includes(x) ? state.saved.filter((v) => v !== x) : [...state.saved, x] }),
    toggleCompare: (x: string) =>
      set({ ...state, compare: state.compare.includes(x) ? state.compare.filter((v) => v !== x) : state.compare.length >= 3 ? [...state.compare.slice(1), x] : [...state.compare, x] }),
    clearCompare: () => set({ ...state, compare: [] }),
  };
}
