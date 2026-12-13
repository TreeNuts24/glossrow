function formatDollars(dollars: number): string {
  const negative = dollars < 0;
  const abs = Math.abs(dollars);
  const grouped = abs.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${negative ? "-" : ""}$${grouped}`;
}

export function formatMoney(cents: number): string {
  return formatDollars(Math.round(cents / 100));
}

/** Whole-dollar total of already-rounded lines, so the subtotal matches what is on screen. */
export function formatLineSum(lineCents: readonly number[]): string {
  const dollars = lineCents.reduce((sum, cents) => sum + Math.round(cents / 100), 0);
  return formatDollars(dollars);
}

export function formatDuration(minutes: number): string {
  if (!Number.isFinite(minutes) || minutes < 0) return "0 min";
  const whole = Math.round(minutes);
  const hours = Math.floor(whole / 60);
  const mins = whole % 60;
  if (hours === 0) return `${mins} min`;
  if (mins === 0) return hours === 1 ? "1 hr" : `${hours} hr`;
  return `${hours} hr ${mins} min`;
}
