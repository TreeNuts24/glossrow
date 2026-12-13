import type { DaySchedule } from "@/lib/slots";
import { cn } from "@/lib/cn";

export function SlotPicker({
  schedule,
  dateISO,
  slotId,
  onDate,
  onSlot,
  error,
}: {
  schedule: DaySchedule[];
  dateISO: string;
  slotId: string;
  onDate: (dateISO: string) => void;
  onSlot: (slotId: string) => void;
  error?: string;
}) {
  const day = schedule.find((item) => item.dateISO === dateISO);

  return (
    <div>
      <p className="text-sm font-semibold leading-snug text-ink" id="date-label">
        Date
      </p>
      {schedule.length === 0 ? (
        <p className="mt-3 text-sm text-muted">Loading available times…</p>
      ) : (
        <>
          <div
            className="mt-4 flex gap-2.5 overflow-x-auto pb-3"
            role="group"
            aria-labelledby="date-label"
          >
            {schedule.map((item) => {
              const selected = item.dateISO === dateISO;
              const weekday = item.isToday ? "Today" : item.label.slice(0, 3);
              const dayNumber = item.dateISO.slice(-2);
              return (
                <button
                  key={item.dateISO}
                  type="button"
                  data-testid="day"
                  data-date={item.dateISO}
                  aria-pressed={selected}
                  onClick={() => onDate(item.dateISO)}
                  className={cn(
                    "min-h-16 min-w-16 shrink-0 rounded-2xl border px-3 py-2.5 text-center",
                    selected
                      ? "border-brand bg-brand text-on-brand"
                      : "border-line bg-surface text-ink",
                  )}
                >
                  <span className="block text-xs leading-snug">{weekday}</span>
                  <span className="mt-1.5 block text-lg font-semibold leading-none tabular-nums">
                    {dayNumber}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-5 text-sm font-semibold leading-snug text-ink" id="time-label">
            Time
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Past times are closed. Booked slots are a fixed sample pattern, not a live calendar.
          </p>
          <div
            className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3"
            role="group"
            aria-labelledby="time-label"
          >
            {(day?.slots ?? []).map((slot) => {
              const selected = slot.id === slotId && slot.status === "open";
              const statusLabel =
                slot.status === "open" ? "Open" : slot.status === "booked" ? "Booked" : "Past";
              return (
                <button
                  key={slot.id}
                  type="button"
                  data-testid="slot"
                  data-slot-id={slot.id}
                  data-status={slot.status}
                  disabled={slot.status !== "open"}
                  aria-pressed={selected}
                  onClick={() => onSlot(slot.id)}
                  className={cn(
                    "min-h-14 rounded-xl border px-3.5 py-2.5 text-left text-sm leading-snug disabled:cursor-not-allowed disabled:opacity-50",
                    selected
                      ? "border-brand bg-brand text-on-brand"
                      : "border-line bg-canvas text-ink",
                  )}
                >
                  <span className="block font-semibold tabular-nums">{slot.label}</span>
                  <span className="mt-0.5 block text-xs leading-snug">{statusLabel}</span>
                </button>
              );
            })}
          </div>
        </>
      )}
      {error ? (
        <p id="slot-error" role="alert" className="mt-3 text-sm leading-relaxed text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
