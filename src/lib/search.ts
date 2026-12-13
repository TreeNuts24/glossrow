import { isAddonId } from "../data/addons";
import { isCadenceId } from "../data/cadences";
import { isPackageId } from "../data/packages";
import type { AddonId, CadenceId, PackageId, VehicleSizeId } from "../data/types";
import { isVehicleSizeId } from "../data/vehicles";
import { isBookingReference } from "./ids";

export interface BookSearch {
  vehicle: VehicleSizeId;
  pkg: PackageId;
  cadence: CadenceId;
  addons: AddonId[];
  /** Existing demo reference when this visit is a reschedule. */
  rs?: string;
}

export function parseAddonParam(value: unknown): AddonId[] {
  const parts = Array.isArray(value)
    ? value.flatMap((item) => (typeof item === "string" ? item.split(",") : []))
    : typeof value === "string"
      ? value.split(",")
      : [];
  const ids: AddonId[] = [];
  for (const part of parts) {
    const trimmed = part.trim();
    if (isAddonId(trimmed) && !ids.includes(trimmed)) ids.push(trimmed);
  }
  return ids;
}

export const DEFAULT_BOOK_SEARCH: BookSearch = {
  vehicle: "coupe",
  pkg: "full",
  cadence: "biweekly",
  addons: [],
};

export function parseBookSearch(search: Record<string, unknown>): BookSearch {
  const parsed: BookSearch = {
    vehicle: isVehicleSizeId(search.vehicle) ? search.vehicle : DEFAULT_BOOK_SEARCH.vehicle,
    pkg: isPackageId(search.pkg) ? search.pkg : DEFAULT_BOOK_SEARCH.pkg,
    cadence: isCadenceId(search.cadence) ? search.cadence : DEFAULT_BOOK_SEARCH.cadence,
    addons: parseAddonParam(search.addons),
  };
  if (typeof search.rs === "string" && isBookingReference(search.rs)) {
    parsed.rs = search.rs;
  }
  return parsed;
}
