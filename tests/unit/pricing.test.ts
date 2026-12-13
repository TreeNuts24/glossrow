import { describe, expect, it } from "vitest";
import {
  ADDON_IDS,
  CADENCE_IDS,
  PACKAGE_IDS,
  VEHICLE_SIZE_IDS,
  type AddonId,
  type CadenceId,
  type PackageId,
  type VehicleSizeId,
} from "../../src/data/types";
import { formatLineSum, formatMoney } from "../../src/lib/format";
import { durationMinutes } from "../../src/lib/duration";
import { priceAddonCents, pricePackageCents } from "../../src/lib/pricing";
import { buildQuote } from "../../src/lib/quote";

describe("price and duration matrix", () => {
  it("matches hand-checked fixtures", () => {
    expect(pricePackageCents("express", "coupe", "once")).toBe(8900);
    expect(pricePackageCents("express", "large", "once")).toBe(13795);
    expect(pricePackageCents("express", "coupe", "weekly")).toBe(6942);
    expect(pricePackageCents("full", "mid", "biweekly")).toBe(31672);
    expect(priceAddonCents("pet-hair", "coupe", "once")).toBe(4000);
    expect(priceAddonCents("pet-hair", "large", "once")).toBe(6200);
    expect(durationMinutes("express", "coupe", [])).toBe(50);
    expect(durationMinutes("express", "large", [])).toBe(70);
    expect(durationMinutes("express", "coupe", ["pet-hair"])).toBe(80);
    expect(durationMinutes("express", "large", ["pet-hair"])).toBe(112);
  });

  it("prices every package, size, cadence, and add-on", () => {
    for (const packageId of PACKAGE_IDS) {
      let previousVehicle = 0;
      for (const vehicleSizeId of VEHICLE_SIZE_IDS) {
        for (const cadenceId of CADENCE_IDS) {
          const bare = buildQuote({ packageId, vehicleSizeId, cadenceId, addonIds: [] });
          expect(bare.packageCents).toBe(pricePackageCents(packageId, vehicleSizeId, cadenceId));
          expect(bare.addonsCents).toBe(0);
          expect(bare.subtotalCents).toBe(bare.packageCents);
          expect(bare.durationMinutes).toBe(durationMinutes(packageId, vehicleSizeId, []));
          expect(bare.addonLines).toEqual([]);

          for (const addonId of ADDON_IDS) {
            const withOne = buildQuote({
              packageId,
              vehicleSizeId,
              cadenceId,
              addonIds: [addonId],
            });
            expect(withOne.addonsCents).toBe(priceAddonCents(addonId, vehicleSizeId, cadenceId));
            expect(withOne.subtotalCents).toBe(withOne.packageCents + withOne.addonsCents);
            expect(withOne.subtotalCents).toBeGreaterThan(bare.subtotalCents);
            expect(withOne.durationMinutes).toBe(
              durationMinutes(packageId, vehicleSizeId, [addonId]),
            );
            expect(withOne.durationMinutes).toBeGreaterThan(bare.durationMinutes);
            expect(withOne.addonLines).toHaveLength(1);
            expect(withOne.addonLines[0]?.id).toBe(addonId);
          }

          const allIds = [...ADDON_IDS];
          const all = buildQuote({ packageId, vehicleSizeId, cadenceId, addonIds: allIds });
          const reversed = buildQuote({
            packageId,
            vehicleSizeId,
            cadenceId,
            addonIds: [...allIds].reverse(),
          });
          expect(all.subtotalCents).toBe(reversed.subtotalCents);
          expect(all.durationMinutes).toBe(reversed.durationMinutes);
          expect(all.addonsCents).toBe(
            ADDON_IDS.reduce((sum, id) => sum + priceAddonCents(id, vehicleSizeId, cadenceId), 0),
          );

          const duplicated = buildQuote({
            packageId,
            vehicleSizeId,
            cadenceId,
            addonIds: [ADDON_IDS[0], ADDON_IDS[0]],
          });
          const once = buildQuote({
            packageId,
            vehicleSizeId,
            cadenceId,
            addonIds: [ADDON_IDS[0]],
          });
          expect(duplicated.subtotalCents).toBe(once.subtotalCents);
          expect(duplicated.durationMinutes).toBe(once.durationMinutes);
        }

        const sized = pricePackageCents(packageId, vehicleSizeId, "once");
        if (previousVehicle > 0) expect(sized).toBeGreaterThan(previousVehicle);
        previousVehicle = sized;
      }
    }
  });

  it("orders maintenance cheaper than one-time, and larger vehicles higher", () => {
    const cadencePrices = (["weekly", "biweekly", "monthly", "once"] as const).map((cadence) =>
      pricePackageCents("ceramic", "small", cadence),
    );
    expect(cadencePrices[0]).toBeLessThan(cadencePrices[1] ?? 0);
    expect(cadencePrices[1]).toBeLessThan(cadencePrices[2] ?? 0);
    expect(cadencePrices[2]).toBeLessThan(cadencePrices[3] ?? 0);

    const sizes = VEHICLE_SIZE_IDS.map((id) => pricePackageCents("interior", id, "monthly"));
    expect(sizes[0]).toBeLessThan(sizes[1] ?? 0);
    expect(sizes[1]).toBeLessThan(sizes[2] ?? 0);
    expect(sizes[2]).toBeLessThan(sizes[3] ?? 0);
  });

  it("displayed subtotal matches the sum of rounded lines", () => {
    for (const packageId of PACKAGE_IDS) {
      for (const vehicleSizeId of VEHICLE_SIZE_IDS) {
        for (const cadenceId of CADENCE_IDS) {
          const quote = buildQuote({
            packageId,
            vehicleSizeId,
            cadenceId,
            addonIds: [...ADDON_IDS],
          });
          const lines = [quote.packageCents, ...quote.addonLines.map((line) => line.cents)];
          const summed = lines.reduce((total, cents) => total + Math.round(cents / 100), 0);
          expect(formatLineSum(lines)).toBe(formatMoney(summed * 100));
        }
      }
    }
  });

  it("rejects unknown ids", () => {
    expect(() => pricePackageCents("nope" as PackageId, "coupe", "once")).toThrow(
      /Unknown package/,
    );
    expect(() => pricePackageCents("express", "nope" as VehicleSizeId, "once")).toThrow(
      /Unknown vehicle/,
    );
    expect(() => priceAddonCents("nope" as AddonId, "coupe", "once")).toThrow(/Unknown add-on/);
    expect(() => durationMinutes("express", "coupe", ["nope" as AddonId])).toThrow(
      /Unknown add-on/,
    );
    expect(() => pricePackageCents("express", "coupe", "nope" as CadenceId)).toThrow(
      /Unknown cadence/,
    );
  });
});
