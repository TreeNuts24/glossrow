import { isAddonId } from "../data/addons";
import { isCadenceId } from "../data/cadences";
import { isPackageId } from "../data/packages";
import { isSlotId } from "../data/slots";
import type { AddonId, DemoBooking } from "../data/types";
import { isVehicleSizeId } from "../data/vehicles";
import { isBookingReference } from "./ids";
import {
  validateEmailAddress,
  validateNotes,
  validatePersonName,
  validateVehicleText,
} from "./validation";

export const BOOKING_STORAGE_KEY = "gloss-row.demo-bookings.v1";
export const THEME_STORAGE_KEY = "gloss-row.theme";

export interface KeyValueStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function isString(value: unknown): value is string {
  return typeof value === "string";
}

export function isDemoBooking(value: unknown): value is DemoBooking {
  if (!value || typeof value !== "object") return false;
  const row = value as Record<string, unknown>;
  if (!isString(row.id) || !isBookingReference(row.id)) return false;
  if (!isString(row.createdAt) || row.createdAt.length < 10 || row.createdAt.length > 40)
    return false;
  if (!isVehicleSizeId(row.vehicleSizeId)) return false;
  if (!isString(row.make) || validateVehicleText(row.make, "make")) return false;
  if (!isString(row.model) || validateVehicleText(row.model, "model")) return false;
  if (!isPackageId(row.packageId)) return false;
  if (!isCadenceId(row.cadenceId)) return false;
  if (!Array.isArray(row.addonIds)) return false;
  if (row.addonIds.some((id) => !isAddonId(id))) return false;
  const addonIds = row.addonIds as AddonId[];
  if (new Set(addonIds).size !== addonIds.length) return false;
  if (!isString(row.zip) || !/^\d{5}$/.test(row.zip)) return false;
  if (
    !isString(row.neighborhood) ||
    row.neighborhood.trim().length < 2 ||
    row.neighborhood.length > 40
  ) {
    return false;
  }
  if (!isString(row.date) || !DATE_RE.test(row.date)) return false;
  if (!isString(row.slotId) || !isSlotId(row.slotId)) return false;
  if (!isString(row.slotLabel) || row.slotLabel.length < 3 || row.slotLabel.length > 20)
    return false;
  if (!isString(row.name) || validatePersonName(row.name)) return false;
  if (!isString(row.email) || validateEmailAddress(row.email)) return false;
  if (!isString(row.notes) || validateNotes(row.notes)) return false;
  if (
    typeof row.subtotalCents !== "number" ||
    !Number.isInteger(row.subtotalCents) ||
    row.subtotalCents < 0
  ) {
    return false;
  }
  if (
    typeof row.durationMinutes !== "number" ||
    !Number.isInteger(row.durationMinutes) ||
    row.durationMinutes < 0
  ) {
    return false;
  }
  return true;
}

export function loadBookings(store: KeyValueStore): DemoBooking[] {
  let raw: string | null;
  try {
    raw = store.getItem(BOOKING_STORAGE_KEY);
  } catch {
    return [];
  }
  if (raw === null) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      try {
        store.removeItem(BOOKING_STORAGE_KEY);
      } catch {
        /* keep going with an empty list */
      }
      return [];
    }
    const valid = parsed.filter(isDemoBooking);
    if (valid.length !== parsed.length) {
      try {
        store.setItem(BOOKING_STORAGE_KEY, JSON.stringify(valid));
      } catch {
        /* return the readable rows even if the rewrite fails */
      }
    }
    return valid;
  } catch {
    try {
      store.removeItem(BOOKING_STORAGE_KEY);
    } catch {
      /* ignore a store that cannot be cleared */
    }
    return [];
  }
}

export function saveBooking(store: KeyValueStore, booking: DemoBooking): DemoBooking[] {
  if (!isDemoBooking(booking)) {
    throw new Error("Refusing to store an invalid demo booking.");
  }
  const next = [booking, ...loadBookings(store).filter((item) => item.id !== booking.id)];
  store.setItem(BOOKING_STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function cancelBooking(store: KeyValueStore, id: string): DemoBooking[] {
  const next = loadBookings(store).filter((item) => item.id !== id);
  store.setItem(BOOKING_STORAGE_KEY, JSON.stringify(next));
  return next;
}
