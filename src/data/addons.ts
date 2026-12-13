import type { AddonId } from "./types";

export interface Addon {
  id: AddonId;
  name: string;
  detail: string;
  baseCents: number;
  minutes: number;
}

export const ADDONS: readonly Addon[] = [
  {
    id: "headlights",
    name: "Headlight restoration",
    detail: "Sand, polish, and UV-seal both lamps so the beam is clear again.",
    baseCents: 5500,
    minutes: 35,
  },
  {
    id: "pet-hair",
    name: "Pet hair removal",
    detail: "An extra extraction pass for hair worked into seats and carpet.",
    baseCents: 4000,
    minutes: 30,
  },
  {
    id: "sealant",
    name: "Wheel & glass sealant",
    detail: "A dedicated coating on wheel faces and exterior glass.",
    baseCents: 4800,
    minutes: 25,
  },
  {
    id: "engine",
    name: "Engine bay wash",
    detail: "Cover electronics, degrease, rinse low, and dress plastic covers.",
    baseCents: 3600,
    minutes: 25,
  },
];

export function isAddonId(value: unknown): value is AddonId {
  return typeof value === "string" && ADDONS.some((addon) => addon.id === value);
}

export function addonById(id: AddonId): Addon {
  const found = ADDONS.find((addon) => addon.id === id);
  if (!found) throw new Error(`Unknown add-on: ${id}`);
  return found;
}

export function uniqueAddons(ids: readonly AddonId[]): AddonId[] {
  const seen = new Set<AddonId>();
  const unique: AddonId[] = [];
  for (const id of ids) {
    if (seen.has(id)) continue;
    seen.add(id);
    unique.push(addonById(id).id);
  }
  return unique;
}
