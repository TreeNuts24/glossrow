import { addonById, uniqueAddons } from "../data/addons";
import { cadenceById } from "../data/cadences";
import { packageById } from "../data/packages";
import type { AddonId, CadenceId, PackageId, VehicleSizeId } from "../data/types";
import { vehicleById } from "../data/vehicles";

/** Nearest cent after scaling by basis points (10000 = 100%). */
export function applyBps(cents: number, bps: number): number {
  return Math.round((cents * bps) / 10000);
}

export function pricePackageCents(
  packageId: PackageId,
  vehicleSizeId: VehicleSizeId,
  cadenceId: CadenceId,
): number {
  const sized = applyBps(packageById(packageId).baseCents, vehicleById(vehicleSizeId).priceBps);
  return applyBps(sized, cadenceById(cadenceId).bps);
}

export function priceAddonCents(
  addonId: AddonId,
  vehicleSizeId: VehicleSizeId,
  cadenceId: CadenceId,
): number {
  const sized = applyBps(addonById(addonId).baseCents, vehicleById(vehicleSizeId).priceBps);
  return applyBps(sized, cadenceById(cadenceId).bps);
}

export function priceAddonsCents(
  addonIds: readonly AddonId[],
  vehicleSizeId: VehicleSizeId,
  cadenceId: CadenceId,
): number {
  return uniqueAddons(addonIds).reduce(
    (sum, id) => sum + priceAddonCents(id, vehicleSizeId, cadenceId),
    0,
  );
}
