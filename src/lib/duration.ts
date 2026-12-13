import { addonById, uniqueAddons } from "../data/addons";
import { packageById } from "../data/packages";
import type { AddonId, PackageId, VehicleSizeId } from "../data/types";
import { vehicleById } from "../data/vehicles";

export function addonDurationMinutes(addonId: AddonId, vehicleSizeId: VehicleSizeId): number {
  return Math.round((addonById(addonId).minutes * vehicleById(vehicleSizeId).durationBps) / 10000);
}

export function durationMinutes(
  packageId: PackageId,
  vehicleSizeId: VehicleSizeId,
  addonIds: readonly AddonId[],
): number {
  const vehicle = vehicleById(vehicleSizeId);
  const scaledPackage = Math.round(
    (packageById(packageId).baseMinutes * vehicle.durationBps) / 10000,
  );
  const extras = uniqueAddons(addonIds).reduce(
    (sum, id) => sum + addonDurationMinutes(id, vehicleSizeId),
    0,
  );
  return scaledPackage + extras;
}
