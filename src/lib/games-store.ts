import { useCallback, useEffect, useState } from "react";
import type { Duel, Prediction } from "@/lib/games";

/** Local-only state for engagement features (not synced to the server). */
export type GamesState = {
  predictions: Prediction[];
  lastSpinDay: string | null;
  spins: { day: string; prizeId: string }[];
  badges: string[];
  duels: Duel[];
  pendingDuel: string | null;
};

const KEY = "cy.games.v1";
export const DUEL_PARAM = "duel";
const EMPTY: GamesState = { predictions: [], lastSpinDay: null, spins: [], badges: [], duels: [], pendingDuel: null };
const listeners = new Set<() => void>();

function read(): GamesState {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...EMPTY, ...(JSON.parse(raw) as Partial<GamesState>) } : EMPTY;
  } catch {
    return EMPTY;
  }
}

export function updateGames(fn: (s: GamesState) => GamesState) {
  const next = fn(read());
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

export function useGames(): [GamesState, (fn: (s: GamesState) => GamesState) => void] {
  const [state, setState] = useState<GamesState>(EMPTY);
  useEffect(() => {
    const sync = () => setState(read());
    sync();
    listeners.add(sync);
    window.addEventListener("storage", sync);
    return () => {
      listeners.delete(sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return [state, useCallback(updateGames, [])];
}

/** Client-only: remember an incoming ?duel= code so the duel screen can offer to join it. */
export function captureIncomingDuel() {
  if (typeof window === "undefined") return;
  const code = new URLSearchParams(window.location.search).get(DUEL_PARAM);
  if (code && /^D[A-Z0-9]{5}$/.test(code)) updateGames((s) => ({ ...s, pendingDuel: code }));
}

export function addBadge(s: GamesState, id: string): GamesState {
  return s.badges.includes(id) ? s : { ...s, badges: [...s.badges, id] };
}
