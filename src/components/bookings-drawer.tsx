import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cadenceById } from "@/data/cadences";
import { packageById } from "@/data/packages";
import { vehicleById } from "@/data/vehicles";
import { buttonClass } from "@/lib/button-styles";
import { formatDuration, formatMoney } from "@/lib/format";
import { useBookings } from "@/lib/use-bookings";

export function BookingsDrawer() {
  const { bookings, drawerOpen, setDrawerOpen, cancel } = useBookings();

  return (
    <Dialog.Root open={drawerOpen} onOpenChange={setDrawerOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-scrim" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-line bg-surface p-6 focus:outline-none">
          <div className="flex items-start justify-between gap-4">
            <Dialog.Title className="font-display text-2xl text-ink">My demo bookings</Dialog.Title>
            <Dialog.Close
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line"
              aria-label="Close bookings"
            >
              <X className="size-5" aria-hidden="true" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="mt-3 text-sm leading-relaxed text-muted">
            Saved in this browser only. Reload the page and they stay. Cancel removes a test
            booking.
          </Dialog.Description>
          <div className="mt-6 flex-1 space-y-4 overflow-y-auto">
            {bookings.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-line px-5 py-8 text-sm leading-relaxed text-muted">
                No demo bookings yet. Finish the booking flow to park one here.
              </p>
            ) : (
              bookings.map((booking) => (
                <article
                  key={booking.id}
                  className="rounded-2xl border border-line bg-canvas p-5"
                  data-testid="saved-booking"
                >
                  <p className="font-semibold tabular-nums text-ink" data-testid="saved-booking-id">
                    {booking.id}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink">
                    {packageById(booking.packageId).name} ·{" "}
                    {vehicleById(booking.vehicleSizeId).label}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {booking.make} {booking.model} · {cadenceById(booking.cadenceId).label}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {booking.date} · {booking.slotLabel} · {booking.neighborhood}
                  </p>
                  <p className="mt-3 text-sm leading-snug tabular-nums text-ink">
                    {formatMoney(booking.subtotalCents)} · {formatDuration(booking.durationMinutes)}
                  </p>
                  <button
                    type="button"
                    className={`${buttonClass("secondary")} mt-4`}
                    onClick={() => cancel(booking.id)}
                    aria-label={`Cancel booking ${booking.id}`}
                  >
                    Cancel booking
                  </button>
                </article>
              ))
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
