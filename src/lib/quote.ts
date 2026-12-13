import { addonById, uniqueAddons } from "../data/addons";
import type { AddonId, CadenceId, PackageId, VehicleSizeId } from "../data/types";
import { addonDurationMinutes, durationMinutes } from "./duration";
import { priceAddonCents, pricePackageCents } from "./pricing";

export interface QuoteAddonLine {
  id: AddonId;
  label: string;
  cents: number;
  minutes: number;
}

export interface Quote {
  packageCents: number;
  addonsCents: number;
  subtotalCents: number;
  durationMinutes: number;
  addonLines: QuoteAddonLine[];
}

export interface QuoteInput {
  packageId: PackageId;
  vehicleSizeId: VehicleSizeId;
  cadenceId: CadenceId;
  addonIds: readonly AddonId[];
}

export function buildQuote(input: QuoteInput): Quote {
  const addonLines = uniqueAddons(input.addonIds).map((id) => ({
    id,
    label: addonById(id).name,
    cents: priceAddonCents(id, input.vehicleSizeId, input.cadenceId),
    minutes: addonDurationMinutes(id, input.vehicleSizeId),
  }));
  const packageCents = pricePackageCents(input.packageId, input.vehicleSizeId, input.cadenceId);
  const addonsCents = addonLines.reduce((sum, line) => sum + line.cents, 0);
  return {
    packageCents,
    addonsCents,
    subtotalCents: packageCents + addonsCents,
    durationMinutes: durationMinutes(input.packageId, input.vehicleSizeId, input.addonIds),
    addonLines,
  };
}
