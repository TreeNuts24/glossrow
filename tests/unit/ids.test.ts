import { describe, expect, it } from "vitest";
import { createBookingReference, createUniqueBookingReference } from "../../src/lib/ids";
import { parseBookSearch } from "../../src/lib/search";

describe("booking references and search", () => {
  it("builds a stable demo reference from a random source", () => {
    expect(createBookingReference(() => 0)).toBe("GR-AAAAAA");
    expect(createBookingReference(() => 0)).toBe(createBookingReference(() => 0));
    expect(createBookingReference(() => 0.999)).toMatch(/^GR-[A-Z2-9]{6}$/);
    let rolls = 0;
    const unique = createUniqueBookingReference(["GR-AAAAAA"], () => {
      rolls += 1;
      return rolls === 1 ? 0 : 0.42;
    });
    expect(unique).toMatch(/^GR-[A-Z2-9]{6}$/);
    expect(unique).not.toBe("GR-AAAAAA");
  });

  it("parses booking search with defaults and drops unknown add-ons", () => {
    expect(parseBookSearch({})).toEqual({
      vehicle: "coupe",
      pkg: "full",
      cadence: "biweekly",
      addons: [],
    });
    expect(
      parseBookSearch({
        vehicle: "large",
        pkg: "ceramic",
        cadence: "weekly",
        addons: "pet-hair,nope,sealant,pet-hair",
      }),
    ).toEqual({
      vehicle: "large",
      pkg: "ceramic",
      cadence: "weekly",
      addons: ["pet-hair", "sealant"],
    });
    expect(parseBookSearch({ vehicle: "bus", addons: ["engine", "engine"] }).addons).toEqual([
      "engine",
    ]);
    expect(parseBookSearch({ rs: "GR-ABC234" }).rs).toBe("GR-ABC234");
    expect(parseBookSearch({ rs: "GR-ABC234-99" }).rs).toBeUndefined();
    expect(parseBookSearch({ rs: "nope" }).rs).toBeUndefined();
  });
});
