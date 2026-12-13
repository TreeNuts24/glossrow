const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const REFERENCE = /^GR-[A-Z2-9]{6}$/;

export function isBookingReference(value: string): boolean {
  return REFERENCE.test(value);
}

export function createBookingReference(random: () => number = Math.random): string {
  let reference = "GR-";
  for (let index = 0; index < 6; index += 1) {
    const roll = random();
    const safe = Number.isFinite(roll) ? Math.min(0.999999, Math.max(0, roll)) : 0;
    reference += ALPHABET[Math.floor(safe * ALPHABET.length)];
  }
  return reference;
}

export function createUniqueBookingReference(
  existing: readonly string[],
  random: () => number = Math.random,
): string {
  const taken = new Set(existing);
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const reference = createBookingReference(random);
    if (!taken.has(reference)) return reference;
  }
  return createBookingReference(random);
}
