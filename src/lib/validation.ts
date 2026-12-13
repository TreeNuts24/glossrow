import { neighborhoodByZip } from "../data/neighborhoods";

const PERSON_NAME = /^[A-Za-z][A-Za-z .'-]{1,79}$/;
const VEHICLE_TEXT = /^[A-Za-z0-9][A-Za-z0-9 .+'&/-]{0,39}$/;
const EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

export function validatePersonName(raw: string): string | null {
  const value = raw.trim();
  if (!value) return "Enter the name we should put on the booking.";
  if (value.length < 2) return "Use at least 2 characters.";
  if (!PERSON_NAME.test(value)) return "Use letters, spaces, apostrophes, or hyphens.";
  return null;
}

export function validateVehicleText(raw: string, label: "make" | "model"): string | null {
  const value = raw.trim();
  if (!value) return label === "make" ? "Enter the vehicle make." : "Enter the vehicle model.";
  if (!VEHICLE_TEXT.test(value)) {
    return label === "make"
      ? "That make looks off — use letters and numbers."
      : "That model looks off — use letters and numbers.";
  }
  return null;
}

export function validateEmailAddress(raw: string): string | null {
  const value = raw.trim();
  if (!value || value.length > 120 || !EMAIL.test(value)) return "Enter a valid email address.";
  return null;
}

export function validateNotes(raw: string): string | null {
  if (raw.trim().length > 400) return "Keep notes under 400 characters.";
  return null;
}

export function validateAck(checked: boolean): string | null {
  if (!checked) return "Confirm you understand this is a portfolio demo.";
  return null;
}

export type ZipCheck =
  | { status: "empty"; message: string }
  | { status: "partial"; message: string }
  | { status: "invalid"; message: string }
  | { status: "outside"; message: string }
  | { status: "inside"; message: string; zip: string; neighborhood: string };

export function validateZipInput(raw: string): ZipCheck {
  const value = raw.trim();
  if (!value) {
    return { status: "empty", message: "Enter a ZIP or choose a neighborhood." };
  }
  if (!/^\d*$/.test(value)) {
    return { status: "invalid", message: "Enter a 5-digit ZIP code." };
  }
  if (value.length < 5) {
    return { status: "partial", message: "Keep typing a 5-digit ZIP." };
  }
  if (value.length > 5) {
    return { status: "invalid", message: "Enter a 5-digit ZIP code." };
  }
  const area = neighborhoodByZip(value);
  if (!area) {
    return { status: "outside", message: "That ZIP is outside this demo service area." };
  }
  return {
    status: "inside",
    message: `${area.zip} · ${area.name} is in the sample service area.`,
    zip: area.zip,
    neighborhood: area.name,
  };
}
