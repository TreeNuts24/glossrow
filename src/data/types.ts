export const VEHICLE_SIZE_IDS = ["coupe", "small", "mid", "large"] as const;
export type VehicleSizeId = (typeof VEHICLE_SIZE_IDS)[number];

export const PACKAGE_IDS = ["express", "interior", "full", "ceramic"] as const;
export type PackageId = (typeof PACKAGE_IDS)[number];

export const CADENCE_IDS = ["once", "weekly", "biweekly", "monthly"] as const;
export type CadenceId = (typeof CADENCE_IDS)[number];

export const ADDON_IDS = ["headlights", "pet-hair", "sealant", "engine"] as const;
export type AddonId = (typeof ADDON_IDS)[number];

export const CATEGORY_IDS = ["all", "exterior", "interior", "full", "protection"] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];

export type PackageCategory = Exclude<CategoryId, "all">;

export interface DemoBooking {
  id: string;
  createdAt: string;
  vehicleSizeId: VehicleSizeId;
  make: string;
  model: string;
  packageId: PackageId;
  cadenceId: CadenceId;
  addonIds: AddonId[];
  zip: string;
  neighborhood: string;
  date: string;
  slotId: string;
  slotLabel: string;
  name: string;
  email: string;
  notes: string;
  subtotalCents: number;
  durationMinutes: number;
}
