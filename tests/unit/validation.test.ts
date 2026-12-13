import { describe, expect, it } from "vitest";
import {
  validateAck,
  validateEmailAddress,
  validateNotes,
  validatePersonName,
  validateVehicleText,
  validateZipInput,
} from "../../src/lib/validation";

describe("form and ZIP validators", () => {
  it("checks names", () => {
    expect(validatePersonName("")).toMatch(/name/);
    expect(validatePersonName(" ")).toMatch(/name/);
    expect(validatePersonName("A")).toMatch(/2 characters/);
    expect(validatePersonName("Al")).toBeNull();
    expect(validatePersonName("Mary-Jane O'Neil")).toBeNull();
    expect(validatePersonName("Ada Lovelace")).toBeNull();
    expect(validatePersonName("José Núñez")).toBeNull();
    expect(validatePersonName("123")).toMatch(/letters/);
    expect(validatePersonName(`${"A".repeat(81)}`)).toMatch(/letters/);
  });

  it("checks make and model", () => {
    expect(validateVehicleText("", "make")).toMatch(/make/);
    expect(validateVehicleText("", "model")).toMatch(/model/);
    expect(validateVehicleText("Honda", "make")).toBeNull();
    expect(validateVehicleText("Škoda", "make")).toBeNull();
    expect(validateVehicleText("F-150", "model")).toBeNull();
    expect(validateVehicleText("Model 3", "model")).toBeNull();
    expect(validateVehicleText("@@@", "make")).toMatch(/make/);
  });

  it("checks email, notes, and the demo acknowledgement", () => {
    expect(validateEmailAddress("")).toMatch(/email/);
    expect(validateEmailAddress("ada@example")).toMatch(/email/);
    expect(validateEmailAddress("ada@example.com")).toBeNull();
    expect(validateEmailAddress(`${"a".repeat(110)}@example.com`)).toMatch(/email/);
    expect(validateNotes("")).toBeNull();
    expect(validateNotes("a".repeat(400))).toBeNull();
    expect(validateNotes("a".repeat(401))).toMatch(/400/);
    expect(validateAck(false)).toMatch(/portfolio demo/);
    expect(validateAck(true)).toBeNull();
  });

  it("checks Nashville sample ZIPs", () => {
    expect(validateZipInput("").status).toBe("empty");
    expect(validateZipInput("3721").status).toBe("partial");
    expect(validateZipInput("37a15").status).toBe("invalid");
    expect(validateZipInput("372150").status).toBe("invalid");
    const hills = validateZipInput("37215");
    expect(hills.status).toBe("inside");
    if (hills.status === "inside") expect(hills.neighborhood).toBe("Green Hills");
    const brentwood = validateZipInput("37027");
    expect(brentwood.status).toBe("inside");
    if (brentwood.status === "inside") expect(brentwood.neighborhood).toBe("Brentwood");
    const franklin = validateZipInput("37064");
    expect(franklin.status).toBe("inside");
    const gulch = validateZipInput("37203");
    expect(gulch.status).toBe("inside");
    if (gulch.status === "inside") expect(gulch.neighborhood).toBe("The Gulch");
    const outside = validateZipInput("90210");
    expect(outside.status).toBe("outside");
    expect(outside.message).toMatch(/outside/);
    expect(validateZipInput("00000").status).toBe("outside");
  });
});
