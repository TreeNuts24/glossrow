import { BookingWizard } from "@/components/booking-wizard";
import type { DemoBooking } from "@/data/types";
import type { BookSearch } from "@/lib/search";

export function BookPage({
  initial,
  existing,
}: {
  initial: BookSearch;
  existing: DemoBooking | null;
}) {
  return (
    <main id="content" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="text-sm font-medium tracking-wide text-brand">
        Portfolio concept · fictional sample booking
      </p>
      <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
        {existing ? `Reschedule demo booking ${existing.id}` : "Book a driveway visit"}
      </h1>
      {initial.rs && !existing ? (
        <p className="mt-4 max-w-2xl leading-relaxed text-ink" data-testid="missing-booking">
          That demo booking wasn't found in this browser.
        </p>
      ) : null}
      <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted">
        Four steps. Nothing here contacts a real shop — the confirmation is a demo reference stored
        in this browser.
      </p>
      <div className="mt-10">
        <BookingWizard initial={initial} existing={existing} />
      </div>
    </main>
  );
}
