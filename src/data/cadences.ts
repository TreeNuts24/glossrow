import type { CadenceId } from "./types";

export interface Cadence {
  id: CadenceId;
  label: string;
  hint: string;
  /** Basis points of the visit price. 10000 = full price. */
  bps: number;
  popular: boolean;
}

export const CADENCES: readonly Cadence[] = [
  { id: "once", label: "One-time", hint: "A single visit", bps: 10000, popular: false },
  { id: "weekly", label: "Weekly", hint: "22% off each visit", bps: 7800, popular: false },
  {
    id: "biweekly",
    label: "Biweekly",
    hint: "14% off · cancel anytime",
    bps: 8600,
    popular: true,
  },
  { id: "monthly", label: "Monthly", hint: "8% off · cancel anytime", bps: 9200, popular: false },
];

export function isCadenceId(value: unknown): value is CadenceId {
  return typeof value === "string" && CADENCES.some((cadence) => cadence.id === value);
}

export function cadenceById(id: CadenceId): Cadence {
  const found = CADENCES.find((cadence) => cadence.id === id);
  if (!found) throw new Error(`Unknown cadence: ${id}`);
  return found;
}
