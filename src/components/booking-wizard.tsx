import * as Dialog from "@radix-ui/react-dialog";
import { useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { uniqueAddons } from "@/data/addons";
import { cadenceById } from "@/data/cadences";
import { PORTFOLIO_DISCLAIMER } from "@/data/content";
import { packageById } from "@/data/packages";
import type { AddonId, CadenceId, DemoBooking, PackageId, VehicleSizeId } from "@/data/types";
import { vehicleById } from "@/data/vehicles";
import { buttonClass } from "@/lib/button-styles";
import { cn } from "@/lib/cn";
import { formatDuration, formatMoney } from "@/lib/format";
import { createUniqueBookingReference } from "@/lib/ids";
import { buildQuote } from "@/lib/quote";
import type { BookSearch } from "@/lib/search";
import { buildSchedule, validateSlotChoice, type DaySchedule } from "@/lib/slots";
import { useBookings } from "@/lib/use-bookings";
import {
  validateAck,
  validateEmailAddress,
  validateNotes,
  validatePersonName,
  validateVehicleText,
  validateZipInput,
} from "@/lib/validation";
import { AreaChecker } from "./area-checker";
import {
  AddonField,
  CadenceField,
  PackagePicker,
  QuoteSummary,
  VehicleSizeField,
} from "./quote-controls";
import { SlotPicker } from "./slot-picker";

const STEPS = [
  { id: 1, label: "Vehicle" },
  { id: 2, label: "Package" },
  { id: 3, label: "Schedule" },
  { id: 4, label: "Contact" },
] as const;

function revealHeldSlot(days: DaySchedule[], dateISO: string, slotId: string): DaySchedule[] {
  if (!dateISO || !slotId) return days;
  return days.map((day) => {
    if (day.dateISO !== dateISO) return day;
    return {
      ...day,
      slots: day.slots.map((slot) =>
        slot.id === slotId && slot.status === "booked" ? { ...slot, status: "open" } : slot,
      ),
    };
  });
}

export function BookingWizard({
  initial,
  existing,
}: {
  initial: BookSearch;
  existing: DemoBooking | null;
}) {
  const navigate = useNavigate();
  const { bookings, save, setDrawerOpen } = useBookings();
  const [step, setStep] = useState(existing ? 3 : 1);
  const [vehicle, setVehicle] = useState<VehicleSizeId>(existing?.vehicleSizeId ?? initial.vehicle);
  const [make, setMake] = useState(existing?.make ?? "");
  const [model, setModel] = useState(existing?.model ?? "");
  const [packageId, setPackageId] = useState<PackageId>(existing?.packageId ?? initial.pkg);
  const [cadence, setCadence] = useState<CadenceId>(existing?.cadenceId ?? initial.cadence);
  const [addons, setAddons] = useState<AddonId[]>(
    existing ? [...existing.addonIds] : initial.addons,
  );
  const [zip, setZip] = useState(existing?.zip ?? "");
  const [dateISO, setDateISO] = useState(existing?.date ?? "");
  const [slotId, setSlotId] = useState(existing?.slotId ?? "");
  const [name, setName] = useState(existing?.name ?? "");
  const [email, setEmail] = useState(existing?.email ?? "");
  const [notes, setNotes] = useState(existing?.notes ?? "");
  const [ack, setAck] = useState(existing !== null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [now, setNow] = useState<Date | null>(null);
  const [confirmed, setConfirmed] = useState<DemoBooking | null>(null);
  const [editingId, setEditingId] = useState<string | null>(existing?.id ?? null);

  useEffect(() => {
    setNow(new Date());
  }, []);

  const schedule = useMemo(() => {
    if (!now) return [];
    const days = buildSchedule(now);
    return editingId ? revealHeldSlot(days, dateISO, slotId) : days;
  }, [dateISO, editingId, now, slotId]);

  useEffect(() => {
    if (!now || dateISO) return;
    const first = buildSchedule(now)[0];
    if (first) setDateISO(first.dateISO);
  }, [now, dateISO]);

  const quote = useMemo(
    () => buildQuote({ packageId, vehicleSizeId: vehicle, cadenceId: cadence, addonIds: addons }),
    [packageId, vehicle, cadence, addons],
  );

  function currentSchedule(): DaySchedule[] {
    const live = new Date();
    setNow(live);
    const days = buildSchedule(live);
    return editingId ? revealHeldSlot(days, dateISO, slotId) : days;
  }

  function closeConfirmation(openBookings = false) {
    const wasEditing = editingId !== null;
    setConfirmed(null);
    setEditingId(null);
    setStep(1);
    setMake("");
    setModel("");
    setZip("");
    setSlotId("");
    setName("");
    setEmail("");
    setNotes("");
    setAck(false);
    setErrors({});
    if (openBookings) setDrawerOpen(true);
    if (wasEditing) {
      void navigate({
        to: "/book",
        search: { vehicle, pkg: packageId, cadence, addons },
        replace: true,
      });
    }
  }

  function selectDate(nextDate: string) {
    setDateISO(nextDate);
    setSlotId((current) => {
      const day = schedule.find((item) => item.dateISO === nextDate);
      const slot = day?.slots.find((item) => item.id === current);
      return slot?.status === "open" ? current : "";
    });
    setErrors((current) => ({ ...current, slot: "" }));
  }

  function scheduleErrors(days: DaySchedule[]): Record<string, string> {
    const zipCheck = validateZipInput(zip);
    const next: Record<string, string> = {};
    if (zipCheck.status !== "inside") {
      next.zip =
        zipCheck.status === "outside" || zipCheck.status === "invalid"
          ? zipCheck.message
          : "Enter a 5-digit ZIP code.";
    }
    const slotError = validateSlotChoice(days, dateISO, slotId);
    if (slotError) next.slot = slotError;
    return next;
  }

  function goNext() {
    if (step === 1) {
      const makeError = validateVehicleText(make, "make");
      const modelError = validateVehicleText(model, "model");
      if (makeError || modelError) {
        setErrors({
          ...(makeError ? { make: makeError } : {}),
          ...(modelError ? { model: modelError } : {}),
        });
        return;
      }
      setErrors({});
      setStep(2);
      return;
    }
    if (step === 2) {
      setErrors({});
      setStep(3);
      return;
    }
    if (step === 3) {
      const days = currentSchedule();
      const found = scheduleErrors(days);
      if (Object.keys(found).length > 0) {
        setErrors(found);
        return;
      }
      setErrors({});
      setStep(4);
    }
  }

  function submit() {
    const nextErrors: Record<string, string> = {};
    const makeError = validateVehicleText(make, "make");
    const modelError = validateVehicleText(model, "model");
    const nameError = validatePersonName(name);
    const emailError = validateEmailAddress(email);
    const notesError = validateNotes(notes);
    const ackError = validateAck(ack);
    const zipCheck = validateZipInput(zip);
    const days = currentSchedule();
    const slotError = validateSlotChoice(days, dateISO, slotId);
    if (makeError) nextErrors.make = makeError;
    if (modelError) nextErrors.model = modelError;
    if (nameError) nextErrors.name = nameError;
    if (emailError) nextErrors.email = emailError;
    if (notesError) nextErrors.notes = notesError;
    if (ackError) nextErrors.ack = ackError;
    if (zipCheck.status !== "inside") {
      nextErrors.zip =
        zipCheck.status === "outside" || zipCheck.status === "invalid"
          ? zipCheck.message
          : "Enter a 5-digit ZIP code.";
    }
    if (slotError) nextErrors.slot = slotError;
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.make || nextErrors.model) setStep(1);
      else if (nextErrors.zip || nextErrors.slot) setStep(3);
      return;
    }
    if (zipCheck.status !== "inside") return;
    const day = days.find((item) => item.dateISO === dateISO);
    const slot = day?.slots.find((item) => item.id === slotId);
    if (!slot) return;
    const prior = editingId ? bookings.find((item) => item.id === editingId) : undefined;
    if (editingId && !prior) {
      setErrors({ form: "That demo booking is no longer in this browser." });
      return;
    }
    const booking: DemoBooking = {
      id: prior ? prior.id : createUniqueBookingReference(bookings.map((item) => item.id)),
      createdAt: prior ? prior.createdAt : new Date().toISOString(),
      vehicleSizeId: vehicle,
      make: make.trim(),
      model: model.trim(),
      packageId,
      cadenceId: cadence,
      addonIds: uniqueAddons(addons),
      zip: zipCheck.zip,
      neighborhood: zipCheck.neighborhood,
      date: dateISO,
      slotId,
      slotLabel: slot.label,
      name: name.trim(),
      email: email.trim(),
      notes: notes.trim(),
      subtotalCents: quote.subtotalCents,
      durationMinutes: quote.durationMinutes,
    };
    try {
      save(booking);
    } catch {
      setErrors({ form: "Could not save this demo booking in this browser." });
      return;
    }
    setConfirmed(booking);
    setErrors({});
  }

  return (
    <form
      noValidate
      className="grid min-w-0 gap-8 lg:grid-cols-3"
      onSubmit={(event) => {
        event.preventDefault();
        if (step < 4) goNext();
        else submit();
      }}
    >
      <div className="min-w-0 lg:col-span-2">
        <ol className="grid grid-cols-2 gap-2.5 sm:grid-cols-4" aria-label="Booking steps">
          {STEPS.map((item) => {
            const current = step === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={cn(
                    "min-h-11 w-full rounded-full border px-3 text-sm font-medium leading-snug",
                    current
                      ? "border-brand bg-brand text-on-brand"
                      : "border-line bg-surface text-ink",
                  )}
                  aria-current={current ? "step" : undefined}
                  disabled={item.id > step}
                  onClick={() => {
                    if (item.id < step) setStep(item.id);
                  }}
                >
                  {item.id}. {item.label}
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-8" data-testid="step-panel">
          {step === 1 ? (
            <div className="space-y-8">
              <VehicleSizeField value={vehicle} onChange={setVehicle} />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  id="make"
                  label="Make"
                  value={make}
                  error={errors.make}
                  autoComplete="off"
                  onChange={(value) => {
                    setMake(value);
                    setErrors((current) => ({ ...current, make: "" }));
                  }}
                />
                <Field
                  id="model"
                  label="Model"
                  value={model}
                  error={errors.model}
                  autoComplete="off"
                  onChange={(value) => {
                    setModel(value);
                    setErrors((current) => ({ ...current, model: "" }));
                  }}
                />
              </div>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="space-y-8">
              <PackagePicker
                vehicle={vehicle}
                cadence={cadence}
                value={packageId}
                onChange={setPackageId}
                showFilter
              />
              <CadenceField value={cadence} onChange={setCadence} />
              <AddonField vehicle={vehicle} cadence={cadence} value={addons} onChange={setAddons} />
              <p className="text-sm text-muted">
                Heavy pet hair or stains may adjust the final quote. This screen is still an
                estimate.
              </p>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="space-y-8">
              <AreaChecker
                zip={zip}
                error={errors.zip || undefined}
                onZip={(value) => {
                  setZip(value);
                  setErrors((current) => ({ ...current, zip: "" }));
                }}
              />
              <SlotPicker
                schedule={schedule}
                dateISO={dateISO}
                slotId={slotId}
                error={errors.slot || undefined}
                onDate={selectDate}
                onSlot={(id) => {
                  setSlotId(id);
                  setErrors((current) => ({ ...current, slot: "" }));
                }}
              />
            </div>
          ) : null}

          {step === 4 ? (
            <div className="space-y-6">
              <Field
                id="guest-name"
                label="Name"
                value={name}
                autoComplete="name"
                error={errors.name}
                onChange={(value) => {
                  setName(value);
                  setErrors((current) => ({ ...current, name: "" }));
                }}
              />
              <Field
                id="guest-email"
                label="Email"
                value={email}
                type="email"
                autoComplete="email"
                error={errors.email}
                onChange={(value) => {
                  setEmail(value);
                  setErrors((current) => ({ ...current, email: "" }));
                }}
              />
              <div>
                <label htmlFor="notes" className="text-sm font-semibold leading-snug text-ink">
                  Driveway notes <span className="font-normal text-muted">(optional)</span>
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={4}
                  maxLength={400}
                  value={notes}
                  aria-invalid={errors.notes ? true : undefined}
                  aria-describedby={errors.notes ? "notes-error" : undefined}
                  onChange={(event) => {
                    setNotes(event.target.value);
                    setErrors((current) => ({ ...current, notes: "" }));
                  }}
                  className="mt-2.5 w-full rounded-xl border border-line bg-canvas px-4 py-3 leading-relaxed text-ink outline-none focus-visible:border-brand"
                />
                {errors.notes ? (
                  <p
                    id="notes-error"
                    role="alert"
                    className="mt-2 text-sm leading-relaxed text-danger"
                  >
                    {errors.notes}
                  </p>
                ) : null}
              </div>
              <label className="flex min-h-11 items-start gap-3 text-sm leading-relaxed text-ink">
                <input
                  id="demo-ack"
                  type="checkbox"
                  className="mt-1 size-4 accent-brand"
                  checked={ack}
                  aria-invalid={errors.ack ? true : undefined}
                  aria-describedby={errors.ack ? "ack-error" : undefined}
                  onChange={(event) => {
                    setAck(event.target.checked);
                    setErrors((current) => ({ ...current, ack: "" }));
                  }}
                />
                <span>
                  I understand this is a portfolio demo and does not schedule a real detailing
                  visit.
                </span>
              </label>
              {errors.ack ? (
                <p id="ack-error" role="alert" className="text-sm leading-relaxed text-danger">
                  {errors.ack}
                </p>
              ) : null}
              {errors.form ? (
                <p role="alert" className="text-sm text-danger">
                  {errors.form}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {step > 1 ? (
            <button
              type="button"
              className={buttonClass("secondary")}
              onClick={() => setStep(step - 1)}
            >
              Back
            </button>
          ) : null}
          {step < 4 ? (
            <button type="submit" className={buttonClass("primary")}>
              Continue
            </button>
          ) : (
            <button type="submit" className={buttonClass("primary")}>
              {editingId ? "Save new time" : "Confirm demo booking"}
            </button>
          )}
        </div>
      </div>

      <aside className="min-w-0 space-y-5 lg:sticky lg:top-40 lg:self-start">
        <div className="rounded-2xl border border-line bg-canvas px-5 py-4 text-sm leading-relaxed text-muted">
          <p data-testid="summary-vehicle">{vehicleById(vehicle).label}</p>
          <p data-testid="summary-cadence">{cadenceById(cadence).label}</p>
          {make || model ? (
            <p>
              {make} {model}
            </p>
          ) : null}
        </div>
        <QuoteSummary quote={quote} packageName={packageById(packageId).name} />
      </aside>

      <Dialog.Root
        open={confirmed !== null}
        onOpenChange={(open) => {
          if (!open) closeConfirmation();
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-scrim" />
          <Dialog.Content className="fixed inset-x-4 top-16 z-50 mx-auto max-h-[85vh] max-w-lg overflow-y-auto rounded-2xl border border-line bg-surface p-6 focus:outline-none sm:top-24 sm:p-8">
            <Dialog.Title className="font-display text-3xl text-ink">
              {editingId ? "Demo booking rescheduled" : "Demo booking saved"}
            </Dialog.Title>
            <Dialog.Description className="mt-4 text-sm leading-relaxed text-pretty text-muted">
              {PORTFOLIO_DISCLAIMER}
            </Dialog.Description>
            {confirmed ? (
              <div className="mt-6 space-y-2.5 text-sm leading-relaxed text-ink">
                <p className="font-display text-2xl tabular-nums" data-testid="booking-reference">
                  {confirmed.id}
                </p>
                <p>
                  {packageById(confirmed.packageId).name} · {confirmed.make} {confirmed.model}
                </p>
                <p>
                  {confirmed.date} · {confirmed.slotLabel} · {confirmed.neighborhood}{" "}
                  {confirmed.zip}
                </p>
                <p className="tabular-nums">
                  {formatMoney(confirmed.subtotalCents)} ·{" "}
                  {formatDuration(confirmed.durationMinutes)}
                </p>
              </div>
            ) : null}
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                className={buttonClass("primary")}
                onClick={() => closeConfirmation(true)}
              >
                View demo bookings
              </button>
              <Dialog.Close type="button" className={buttonClass("secondary")}>
                Close
              </Dialog.Close>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold leading-snug text-ink">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2.5 min-h-11 w-full rounded-xl border border-line bg-canvas px-4 text-ink outline-none focus-visible:border-brand"
      />
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm leading-relaxed text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
