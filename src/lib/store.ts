"use client";

import { useCallback, useEffect, useState } from "react";
import type { Prefs } from "./types";
import { TOURNAMENT_END, TOURNAMENT_START } from "./data/schedule";
import { clampDay } from "./utils";

const PREFS_KEY = "wcc:prefs:v1";

export const DEFAULT_PREFS: Prefs = {
  fanType: "casual",
  favoriteTeamId: null,
  bedtime: "23:30",
  wake: "07:00",
  watchedIds: [],
  simulatePast: false,
};

export function usePrefs() {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (raw) setPrefs({ ...DEFAULT_PREFS, ...JSON.parse(raw) });
    } catch {
      /* corrupt storage — fall back to defaults */
    }
    setReady(true);
  }, []);

  const update = useCallback((patch: Partial<Prefs>) => {
    setPrefs((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(PREFS_KEY, JSON.stringify(next));
      } catch {
        /* storage full / blocked — keep in-memory */
      }
      return next;
    });
  }, []);

  const toggleWatched = useCallback(
    (id: string) => {
      setPrefs((prev) => {
        const has = prev.watchedIds.includes(id);
        const watchedIds = has ? prev.watchedIds.filter((x) => x !== id) : [...prev.watchedIds, id];
        const next = { ...prev, watchedIds };
        try {
          localStorage.setItem(PREFS_KEY, JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    [],
  );

  return { prefs, update, toggleWatched, ready };
}

/** Tracks the "current" tournament day, defaulting to today clamped into range. */
export function useTournamentDay() {
  const [day, setDay] = useState<string>(TOURNAMENT_START);

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    setDay(clampDay(today, TOURNAMENT_START, TOURNAMENT_END));
  }, []);

  const go = useCallback((next: string) => {
    setDay(clampDay(next, TOURNAMENT_START, TOURNAMENT_END));
  }, []);

  return { day, setDay: go, start: TOURNAMENT_START, end: TOURNAMENT_END };
}
