import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { packageById } from "@/data/packages";
import type { AddonId, CadenceId, PackageId, VehicleSizeId } from "@/data/types";
import { buttonClass } from "@/lib/button-styles";
import { buildQuote } from "@/lib/quote";
import {
  AddonField,
  CadenceField,
  PackagePicker,
  QuoteSummary,
  VehicleSizeField,
} from "./quote-controls";

export function PricingSection() {
  const [vehicle, setVehicle] = useState<VehicleSizeId>("coupe");
  const [cadence, setCadence] = useState<CadenceId>("biweekly");
  const [packageId, setPackageId] = useState<PackageId>("full");
  const [addons, setAddons] = useState<AddonId[]>([]);
  const quote = useMemo(
    () => buildQuote({ packageId, vehicleSizeId: vehicle, cadenceId: cadence, addonIds: addons }),
    [packageId, vehicle, cadence, addons],
  );

  return (
    <section id="pricing" className="mx-auto max-w-6xl px-4 pt-20 pb-16 sm:px-6 sm:pt-24 sm:pb-20">
      <p className="text-sm font-medium tracking-wide text-brand">Pricing</p>
      <h2 className="mt-3 font-display text-4xl text-ink">Size first, then the work.</h2>
      <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted">
        Every package price and time updates with the vehicle and the visit rhythm. Add-ons fold
        into the same subtotal.
      </p>
      <div className="mt-10 grid min-w-0 gap-10 lg:grid-cols-3">
        <div className="min-w-0 space-y-9 lg:col-span-2">
          <VehicleSizeField value={vehicle} onChange={setVehicle} />
          <CadenceField value={cadence} onChange={setCadence} />
          <PackagePicker
            vehicle={vehicle}
            cadence={cadence}
            value={packageId}
            onChange={setPackageId}
            showFilter
          />
          <p className="text-sm leading-relaxed text-muted">
            Heavy pet hair, stains, or neglected paint may adjust the final quote after an on-site
            look. Maintenance pricing applies to the package and the add-ons you select.
          </p>
          <AddonField vehicle={vehicle} cadence={cadence} value={addons} onChange={setAddons} />
        </div>
        <div className="min-w-0 lg:sticky lg:top-40 lg:self-start">
          <QuoteSummary quote={quote} packageName={packageById(packageId).name} />
          <Link
            to="/book"
            search={{ vehicle, pkg: packageId, cadence, addons }}
            className={`${buttonClass("primary")} mt-5 w-full`}
            data-testid="book-this-package"
          >
            Book this package
          </Link>
        </div>
      </div>
    </section>
  );
}
