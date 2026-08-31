import { create } from "zustand";
import type { ZoneId } from "@/data/portfolio";

type DriveState = {
  started: boolean;
  activeZone: ZoneId | null;
  insideZone: ZoneId | null;
  suppressed: ZoneId | null;
  nearZone: ZoneId | null;
  visited: ZoneId[];
  car: { x: number; z: number; heading: number };
  setStarted: (v: boolean) => void;
  setInside: (z: ZoneId | null) => void;
  openZone: (z: ZoneId) => void;
  closePanel: () => void;
  setNearZone: (z: ZoneId | null) => void;
  setCar: (c: { x: number; z: number; heading: number }) => void;
  reset: () => void;
};

export const useDrive = create<DriveState>((set, get) => ({
  started: false,
  activeZone: null,
  insideZone: null,
  suppressed: null,
  nearZone: null,
  visited: [],
  car: { x: 0, z: 12, heading: Math.PI },
  setStarted: (v) => set({ started: v }),
  openZone: (z) =>
    set((s) => ({
      activeZone: z,
      nearZone: null,
      visited: s.visited.includes(z) ? s.visited : [...s.visited, z],
    })),
  setInside: (z) => {
    if (z === null) {
      set({ insideZone: null, suppressed: null });
      return;
    }
    set({ insideZone: z });
    const s = get();
    if (s.activeZone === null && s.suppressed !== z) s.openZone(z);
  },
  closePanel: () => set((s) => ({ activeZone: null, suppressed: s.insideZone })),
  setNearZone: (z) => set((s) => (s.nearZone === z ? s : { nearZone: z })),
  setCar: (c) => set({ car: c }),
  reset: () =>
    set({ activeZone: null, insideZone: null, suppressed: null, nearZone: null }),
}));
