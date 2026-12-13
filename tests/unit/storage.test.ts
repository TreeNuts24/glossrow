import { describe, expect, it } from "vitest";
import type { DemoBooking } from "../../src/data/types";
import {
  BOOKING_STORAGE_KEY,
  cancelBooking,
  isDemoBooking,
  loadBookings,
  saveBooking,
  type KeyValueStore,
} from "../../src/lib/storage";

class MemoryStore implements KeyValueStore {
  private readonly map = new Map<string, string>();
  getItem(key: string): string | null {
    return this.map.has(key) ? (this.map.get(key) ?? null) : null;
  }
  setItem(key: string, value: string): void {
    this.map.set(key, value);
  }
  removeItem(key: string): void {
    this.map.delete(key);
  }
}

class BrokenReadStore implements KeyValueStore {
  getItem(): string | null {
    throw new Error("blocked");
  }
  setItem(): void {}
  removeItem(): void {}
}

const booking: DemoBooking = {
  id: "GR-ABC234",
  createdAt: "2026-12-12T18:00:00.000Z",
  vehicleSizeId: "coupe",
  make: "Honda",
  model: "Civic",
  packageId: "express",
  cadenceId: "once",
  addonIds: ["pet-hair"],
  zip: "37215",
  neighborhood: "Green Hills",
  date: "2026-12-20",
  slotId: "1400",
  slotLabel: "2:00 PM",
  name: "Ada Lovelace",
  email: "ada@example.com",
  notes: "",
  subtotalCents: 1000,
  durationMinutes: 60,
};

describe("demo booking storage", () => {
  it("saves, reloads, and cancels", () => {
    const store = new MemoryStore();
    expect(loadBookings(store)).toEqual([]);
    const saved = saveBooking(store, booking);
    expect(saved).toEqual([booking]);
    expect(loadBookings(store)).toEqual([booking]);
    const second: DemoBooking = { ...booking, id: "GR-ZZZ999", name: "Grace Hopper" };
    expect(saveBooking(store, second).map((item) => item.id)).toEqual(["GR-ZZZ999", "GR-ABC234"]);
    const updated: DemoBooking = {
      ...booking,
      date: "2026-12-22",
      slotId: "1700",
      slotLabel: "5:00 PM",
    };
    expect(saveBooking(store, updated).map((item) => item.id)).toEqual(["GR-ABC234", "GR-ZZZ999"]);
    expect(loadBookings(store).find((item) => item.id === "GR-ABC234")?.date).toBe("2026-12-22");
    expect(cancelBooking(store, "GR-ABC234").map((item) => item.id)).toEqual(["GR-ZZZ999"]);
    expect(loadBookings(store).map((item) => item.id)).toEqual(["GR-ZZZ999"]);
    expect(cancelBooking(store, "GR-MISSING")).toHaveLength(1);
  });

  it("recovers from corrupt, non-array, and mixed payloads", () => {
    const corrupt = new MemoryStore();
    corrupt.setItem(BOOKING_STORAGE_KEY, "{");
    expect(loadBookings(corrupt)).toEqual([]);
    expect(corrupt.getItem(BOOKING_STORAGE_KEY)).toBeNull();

    const objectPayload = new MemoryStore();
    objectPayload.setItem(BOOKING_STORAGE_KEY, JSON.stringify({ ok: true }));
    expect(loadBookings(objectPayload)).toEqual([]);
    expect(objectPayload.getItem(BOOKING_STORAGE_KEY)).toBeNull();

    const mixed = new MemoryStore();
    mixed.setItem(
      BOOKING_STORAGE_KEY,
      JSON.stringify([
        booking,
        { bad: true },
        "nope",
        { ...booking, addonIds: ["pet-hair", "pet-hair"] },
      ]),
    );
    expect(loadBookings(mixed)).toEqual([booking]);
    expect(JSON.parse(mixed.getItem(BOOKING_STORAGE_KEY) ?? "[]")).toEqual([booking]);
  });

  it("returns an empty list when the store cannot be read", () => {
    expect(loadBookings(new BrokenReadStore())).toEqual([]);
  });

  it("refuses to persist an invalid booking", () => {
    const store = new MemoryStore();
    expect(() => saveBooking(store, { ...booking, id: "nope" })).toThrow(/invalid demo booking/);
    expect(isDemoBooking({ ...booking, email: "not-an-email" })).toBe(false);
    expect(isDemoBooking(booking)).toBe(true);
  });
});
