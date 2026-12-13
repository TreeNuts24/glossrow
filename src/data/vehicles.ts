import type { VehicleSizeId } from "./types";

export interface VehicleSize {
  id: VehicleSizeId;
  label: string;
  examples: string;
  priceBps: number;
  durationBps: number;
  /** Visual width of the size bar, a Tailwind width class. */
  barClass: string;
}

export const VEHICLE_SIZES: readonly VehicleSize[] = [
  {
    id: "coupe",
    label: "Coupe / Sedan",
    examples: "Civic, Camry, Mustang",
    priceBps: 10000,
    durationBps: 10000,
    barClass: "w-1/2",
  },
  {
    id: "small",
    label: "Small SUV / Truck",
    examples: "RAV4, CR-V, Tacoma",
    priceBps: 11500,
    durationBps: 11000,
    barClass: "w-2/3",
  },
  {
    id: "mid",
    label: "Mid-Size SUV",
    examples: "Highlander, Explorer, 4Runner",
    priceBps: 13200,
    durationBps: 12400,
    barClass: "w-5/6",
  },
  {
    id: "large",
    label: "Large SUV / Van",
    examples: "Suburban, Odyssey, Expedition",
    priceBps: 15500,
    durationBps: 14000,
    barClass: "w-full",
  },
];

export function isVehicleSizeId(value: unknown): value is VehicleSizeId {
  return typeof value === "string" && VEHICLE_SIZES.some((vehicle) => vehicle.id === value);
}

export function vehicleById(id: VehicleSizeId): VehicleSize {
  const found = VEHICLE_SIZES.find((vehicle) => vehicle.id === id);
  if (!found) throw new Error(`Unknown vehicle size: ${id}`);
  return found;
}
