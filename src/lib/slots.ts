import { SLOT_TIMES } from "../data/slots";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export function formatDateISO(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function formatDayLabel(date: Date): string {
  return `${WEEKDAYS[date.getDay()]}, ${MONTHS[date.getMonth()]} ${date.getDate()}`;
}

export function hashString(input: string): number {
  let hash = 2166136261;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/** About one in four future slots is reserved. The pattern is stable for a date and slot. */
export function isSlotReserved(dateISO: string, slotId: string): boolean {
  return hashString(`${dateISO}:${slotId}`) % 4 === 0;
}

export interface ScheduleSlot {
  id: string;
  label: string;
  status: "open" | "booked" | "past";
}

export interface DaySchedule {
  dateISO: string;
  label: string;
  isToday: boolean;
  slots: ScheduleSlot[];
}

export function buildSchedule(now: Date, dayCount = 14): DaySchedule[] {
  if (!Number.isInteger(dayCount) || dayCount < 1) {
    throw new Error("dayCount must be a positive integer");
  }
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days: DaySchedule[] = [];
  for (let offset = 0; offset < dayCount; offset += 1) {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + offset);
    const dateISO = formatDateISO(date);
    const slots: ScheduleSlot[] = SLOT_TIMES.map((slot) => {
      const slotAt = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate(),
        slot.hour,
        slot.minute,
        0,
        0,
      );
      let status: ScheduleSlot["status"] = "open";
      if (slotAt.getTime() <= now.getTime()) status = "past";
      else if (isSlotReserved(dateISO, slot.id)) status = "booked";
      return { id: slot.id, label: slot.label, status };
    });
    days.push({
      dateISO,
      label: formatDayLabel(date),
      isToday: offset === 0,
      slots,
    });
  }
  return days;
}

export function validateSlotChoice(
  schedule: readonly DaySchedule[],
  dateISO: string,
  slotId: string,
): string | null {
  const day = schedule.find((item) => item.dateISO === dateISO);
  if (!day) return "Choose a date in the next 14 days.";
  const slot = day.slots.find((item) => item.id === slotId);
  if (!slot || slot.status !== "open") return "Choose an open time slot.";
  return null;
}
