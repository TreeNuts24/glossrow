export interface SlotTime {
  id: string;
  label: string;
  hour: number;
  minute: number;
}

export const SLOT_TIMES: readonly SlotTime[] = [
  { id: "0800", label: "8:00 AM", hour: 8, minute: 0 },
  { id: "0930", label: "9:30 AM", hour: 9, minute: 30 },
  { id: "1100", label: "11:00 AM", hour: 11, minute: 0 },
  { id: "1230", label: "12:30 PM", hour: 12, minute: 30 },
  { id: "1400", label: "2:00 PM", hour: 14, minute: 0 },
  { id: "1530", label: "3:30 PM", hour: 15, minute: 30 },
  { id: "1700", label: "5:00 PM", hour: 17, minute: 0 },
];

export function isSlotId(value: unknown): value is string {
  return typeof value === "string" && SLOT_TIMES.some((slot) => slot.id === value);
}

export function slotById(id: string): SlotTime | undefined {
  return SLOT_TIMES.find((slot) => slot.id === id);
}
