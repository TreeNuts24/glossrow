import { describe, expect, it } from "vitest";
import { SLOT_TIMES } from "../../src/data/slots";
import { buildSchedule, isSlotReserved, validateSlotChoice } from "../../src/lib/slots";

describe("14-day slot generator", () => {
  const noon = new Date(2026, 11, 12, 12, 0, 0);

  it("builds fourteen local days and excludes past times", () => {
    const days = buildSchedule(noon);
    expect(days).toHaveLength(14);
    expect(days[0]?.dateISO).toBe("2026-12-12");
    expect(days[0]?.isToday).toBe(true);
    expect(days[13]?.dateISO).toBe("2026-12-25");
    expect(days[13]?.isToday).toBe(false);
    expect(days[0]?.slots.find((slot) => slot.id === "0800")?.status).toBe("past");
    expect(days[0]?.slots.find((slot) => slot.id === "1100")?.status).toBe("past");
    expect(days[0]?.slots.find((slot) => slot.id === "1230")?.status).not.toBe("past");
    expect(days[1]?.slots.every((slot) => slot.status !== "past")).toBe(true);
    expect(days[1]?.slots).toHaveLength(SLOT_TIMES.length);
  });

  it("treats a slot that starts at the current minute as past", () => {
    const exact = new Date(2026, 11, 12, 14, 0, 0);
    const days = buildSchedule(exact);
    expect(days[0]?.slots.find((slot) => slot.id === "1400")?.status).toBe("past");
    expect(days[0]?.slots.find((slot) => slot.id === "1530")?.status).not.toBe("past");
  });

  it("closes the whole day after the last slot", () => {
    const late = new Date(2026, 11, 12, 23, 30, 0);
    const days = buildSchedule(late);
    expect(days[0]?.slots.every((slot) => slot.status === "past")).toBe(true);
    expect(days[1]?.slots.some((slot) => slot.status !== "past")).toBe(true);
  });

  it("keeps reserved slots deterministic and aligned with the hash", () => {
    const days = buildSchedule(noon);
    for (const day of days) {
      for (const slot of day.slots) {
        if (slot.status === "past") continue;
        expect(slot.status).toBe(isSlotReserved(day.dateISO, slot.id) ? "booked" : "open");
      }
    }
    expect(isSlotReserved("2026-06-01", "0800")).toBe(isSlotReserved("2026-06-01", "0800"));
  });

  it("validates only open slots on a listed day", () => {
    const days = buildSchedule(noon);
    const tomorrow = days[1];
    expect(tomorrow).toBeDefined();
    if (!tomorrow) return;
    for (const slot of tomorrow.slots) {
      const message = validateSlotChoice(days, tomorrow.dateISO, slot.id);
      if (slot.status === "open") expect(message).toBeNull();
      else expect(message).toMatch(/open time/);
    }
    expect(validateSlotChoice(days, "1999-01-01", "0800")).toMatch(/14 days/);
    const past = days[0]?.slots.find((slot) => slot.status === "past");
    if (past && days[0])
      expect(validateSlotChoice(days, days[0].dateISO, past.id)).toMatch(/open time/);
  });

  it("rejects a bad day count", () => {
    expect(() => buildSchedule(noon, 0)).toThrow(/positive integer/);
  });
});
