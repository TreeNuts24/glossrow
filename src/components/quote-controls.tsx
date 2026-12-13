import { useState } from "react";
import { ADDONS } from "@/data/addons";
import { CADENCES } from "@/data/cadences";
import { CATEGORIES, PACKAGES } from "@/data/packages";
import type { AddonId, CadenceId, CategoryId, PackageId, VehicleSizeId } from "@/data/types";
import { VEHICLE_SIZES } from "@/data/vehicles";
import { addonDurationMinutes, durationMinutes } from "@/lib/duration";
import { formatDuration, formatLineSum, formatMoney } from "@/lib/format";
import { priceAddonCents, pricePackageCents } from "@/lib/pricing";
import type { Quote } from "@/lib/quote";
import { cn } from "@/lib/cn";

export function VehicleSizeField({
  value,
  onChange,
}: {
  value: VehicleSizeId;
  onChange: (id: VehicleSizeId) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-4 text-sm font-semibold leading-snug text-ink">Vehicle size</legend>
      <div className="grid gap-4 sm:grid-cols-2">
        {VEHICLE_SIZES.map((vehicle) => {
          const selected = value === vehicle.id;
          return (
            <label
              key={vehicle.id}
              data-testid={`vehicle-${vehicle.id}`}
              className={cn(
                "choice block cursor-pointer rounded-2xl border p-5",
                selected
                  ? "border-brand bg-brand-soft"
                  : "border-line bg-surface hover:border-brand",
              )}
            >
              <input
                className="sr-only"
                type="radio"
                name="vehicle-size"
                value={vehicle.id}
                checked={value === vehicle.id}
                onChange={() => onChange(vehicle.id)}
              />
              <span className="block font-semibold leading-snug text-ink">{vehicle.label}</span>
              <span className="mt-2 block text-sm leading-relaxed text-muted">
                {vehicle.examples}
              </span>
              <span className="mt-3 block h-1.5 rounded-full bg-line" aria-hidden="true">
                <span className={cn("block h-full rounded-full bg-brand", vehicle.barClass)} />
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function CadenceField({
  value,
  onChange,
}: {
  value: CadenceId;
  onChange: (id: CadenceId) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-4 text-sm font-semibold leading-snug text-ink">
        One-time or maintenance
      </legend>
      <div className="grid gap-4 sm:grid-cols-2">
        {CADENCES.map((cadence) => {
          const selected = value === cadence.id;
          return (
            <label
              key={cadence.id}
              data-testid={`cadence-${cadence.id}`}
              className={cn(
                "choice block cursor-pointer rounded-2xl border p-5",
                selected
                  ? "border-brand bg-brand-soft"
                  : "border-line bg-surface hover:border-brand",
              )}
            >
              <input
                className="sr-only"
                type="radio"
                name="cadence"
                value={cadence.id}
                checked={selected}
                onChange={() => onChange(cadence.id)}
              />
              <span className="flex flex-wrap items-center gap-2">
                <span className="font-semibold leading-snug text-ink">{cadence.label}</span>
                {cadence.popular ? (
                  <span className="rounded-full bg-brand px-2.5 py-1 text-xs font-semibold leading-none text-on-brand">
                    Most popular
                  </span>
                ) : null}
              </span>
              <span className="mt-2 block text-sm leading-relaxed text-muted">{cadence.hint}</span>
            </label>
          );
        })}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        Maintenance plans can be canceled anytime between visits.
      </p>
    </fieldset>
  );
}

export function PackagePicker({
  vehicle,
  cadence,
  value,
  onChange,
  showFilter = false,
}: {
  vehicle: VehicleSizeId;
  cadence: CadenceId;
  value: PackageId;
  onChange: (id: PackageId) => void;
  showFilter?: boolean;
}) {
  const [category, setCategory] = useState<CategoryId>("all");
  const [openId, setOpenId] = useState<PackageId | null>(null);
  const visible = PACKAGES.filter((item) => category === "all" || item.category === category);
  const selectedVisible = visible.some((item) => item.id === value);

  return (
    <div>
      {showFilter ? (
        <div className="flex flex-wrap gap-2.5" role="group" aria-label="Package category">
          {CATEGORIES.map((item) => (
            <button
              key={item.id}
              type="button"
              data-testid={`filter-${item.id}`}
              aria-pressed={category === item.id}
              onClick={() => setCategory(item.id)}
              className={cn(
                "min-h-11 rounded-full border px-4 text-sm font-medium leading-snug",
                category === item.id
                  ? "border-brand bg-brand text-on-brand"
                  : "border-line bg-surface text-ink hover:border-brand",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      ) : null}
      {showFilter && !selectedVisible ? (
        <p className="mt-4 mb-6 text-sm leading-relaxed text-muted">
          This filter hides your current package. The estimate still uses it until you pick another.
        </p>
      ) : null}
      <fieldset className={showFilter && selectedVisible ? "mt-6" : undefined}>
        <legend className="sr-only">Service package</legend>
        <div className="grid gap-4">
          {visible.map((item) => {
            const selected = value === item.id;
            const price = pricePackageCents(item.id, vehicle, cadence);
            const minutes = durationMinutes(item.id, vehicle, []);
            const expanded = openId === item.id;
            const panelId = `package-panel-${item.id}`;
            return (
              <article
                key={item.id}
                data-testid={`package-${item.id}`}
                className="rounded-2xl border border-line bg-surface p-6"
              >
                <label className="choice block cursor-pointer rounded-xl">
                  <input
                    className="sr-only"
                    type="radio"
                    name="service-package"
                    value={item.id}
                    checked={selected}
                    onChange={() => onChange(item.id)}
                  />
                  <span className="flex items-start justify-between gap-4">
                    <span className="min-w-0">
                      <span className="block font-semibold leading-snug">{item.name}</span>
                      <span className="mt-2 block text-sm leading-relaxed text-muted">
                        {item.blurb}
                      </span>
                    </span>
                    <span className="shrink-0 text-right">
                      <span
                        className="block font-semibold leading-snug tabular-nums"
                        data-testid={`price-${item.id}`}
                        data-cents={price}
                      >
                        {formatMoney(price)}
                      </span>
                      <span
                        className="mt-1.5 block text-sm leading-snug text-muted tabular-nums"
                        data-testid={`duration-${item.id}`}
                      >
                        {formatDuration(minutes)}
                      </span>
                    </span>
                  </span>
                </label>
                <button
                  type="button"
                  className="mt-4 min-h-11 text-sm font-semibold leading-snug text-brand"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => setOpenId(expanded ? null : item.id)}
                >
                  {expanded ? "Hide info" : "More info"}
                </button>
                {expanded ? (
                  <div id={panelId} className="mt-3 grid gap-5 sm:grid-cols-2">
                    {item.groups.map((group) => (
                      <div key={group.title}>
                        <h3 className="text-sm font-semibold leading-snug text-ink">
                          {group.title}
                        </h3>
                        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
                          {group.items.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}

export function AddonField({
  vehicle,
  cadence,
  value,
  onChange,
}: {
  vehicle: VehicleSizeId;
  cadence: CadenceId;
  value: readonly AddonId[];
  onChange: (ids: AddonId[]) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-4 text-sm font-semibold leading-snug text-ink">Add-ons</legend>
      <div className="grid gap-4">
        {ADDONS.map((addon) => {
          const selected = value.includes(addon.id);
          const cents = priceAddonCents(addon.id, vehicle, cadence);
          const minutes = addonDurationMinutes(addon.id, vehicle);
          return (
            <label
              key={addon.id}
              data-testid={`addon-${addon.id}`}
              className={cn(
                "choice block cursor-pointer rounded-2xl border p-5",
                selected
                  ? "border-brand bg-brand-soft"
                  : "border-line bg-surface hover:border-brand",
              )}
            >
              <input
                className="sr-only"
                type="checkbox"
                name="addons"
                value={addon.id}
                checked={selected}
                onChange={() => {
                  onChange(selected ? value.filter((id) => id !== addon.id) : [...value, addon.id]);
                }}
              />
              <span className="flex items-start justify-between gap-4">
                <span className="min-w-0">
                  <span className="block font-semibold leading-snug text-ink">{addon.name}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-muted">
                    {addon.detail}
                  </span>
                </span>
                <span className="shrink-0 text-right text-sm leading-snug">
                  <span className="block font-semibold tabular-nums text-ink">
                    {formatMoney(cents)}
                  </span>
                  <span className="mt-1.5 block text-muted tabular-nums">
                    +{formatDuration(minutes)}
                  </span>
                </span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function QuoteSummary({ quote, packageName }: { quote: Quote; packageName: string }) {
  const shownSubtotal = formatLineSum([
    quote.packageCents,
    ...quote.addonLines.map((line) => line.cents),
  ]);
  return (
    <div
      data-testid="summary-card"
      className="min-w-0 rounded-2xl border border-line bg-surface p-6"
    >
      <h2 className="font-display text-2xl text-ink">Estimate</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted" data-testid="summary-package">
        {packageName}
      </p>
      <dl className="mt-5 space-y-3 text-sm leading-snug">
        <div className="flex justify-between gap-4">
          <dt className="min-w-0 text-muted">Package</dt>
          <dd className="shrink-0 tabular-nums text-ink">{formatMoney(quote.packageCents)}</dd>
        </div>
        {quote.addonLines.length === 0 ? (
          <div className="flex justify-between gap-4">
            <dt className="min-w-0 text-muted">Add-ons</dt>
            <dd className="shrink-0 text-ink" data-testid="summary-addons">
              None
            </dd>
          </div>
        ) : (
          quote.addonLines.map((line) => (
            <div key={line.id} className="flex justify-between gap-4">
              <dt className="min-w-0 text-muted" data-testid="summary-addons">
                {line.label}
              </dt>
              <dd className="shrink-0 tabular-nums text-ink">{formatMoney(line.cents)}</dd>
            </div>
          ))
        )}
      </dl>
      <p className="mt-5 flex min-w-0 items-end justify-between gap-4 border-t border-line pt-5">
        <span className="text-sm font-semibold text-ink">Subtotal</span>
        <span
          className="min-w-0 font-display text-3xl leading-none tabular-nums text-ink"
          data-testid="subtotal"
          data-cents={quote.subtotalCents}
        >
          {shownSubtotal}
        </span>
      </p>
      <p
        className="mt-3 text-sm leading-relaxed text-muted"
        data-testid="duration"
        data-minutes={quote.durationMinutes}
      >
        About {formatDuration(quote.durationMinutes)} on site
      </p>
      <p className="sr-only" aria-live="polite">
        Estimated subtotal {shownSubtotal}, about {formatDuration(quote.durationMinutes)}.
      </p>
    </div>
  );
}
