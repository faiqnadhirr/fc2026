import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** "2026-06-11T13:00:00" -> "2026-06-11" */
export function dayOf(iso: string): string {
  return iso.slice(0, 10);
}

export function parseHM(hm: string): number {
  const [h, m] = hm.split(":").map(Number);
  return h * 60 + (m || 0);
}

export function kickoffMinutes(iso: string): number {
  const t = iso.slice(11, 16);
  return parseHM(t);
}

export function formatKickoff(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

export function formatDayLabel(day: string): string {
  const d = new Date(`${day}T12:00:00`);
  return d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
}

export function shortDay(day: string): string {
  const d = new Date(`${day}T12:00:00`);
  return d.toLocaleDateString([], { weekday: "short", day: "numeric" });
}

export function addDays(day: string, n: number): string {
  const d = new Date(`${day}T12:00:00`);
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}

export function clampDay(day: string, lo: string, hi: string): string {
  if (day < lo) return lo;
  if (day > hi) return hi;
  return day;
}
