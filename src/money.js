/** Round a naira amount to the nearest kobo. */
export function roundNaira(amount) {
  return Math.round(amount * 100) / 100;
}

/** Format a naira amount for display, e.g. 12500 -> "₦12,500.00". */
export function formatNaira(amount) {
  const sign = amount < 0 ? '-' : '';
  const [whole, kobo] = Math.abs(amount).toFixed(2).split('.');
  return `${sign}₦${whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}.${kobo}`;
}

/**
 * Split a bill between `people` so that the parts add up exactly to the total.
 * Any leftover kobo goes to the first people in the list.
 */
export function splitBill(total, people) {
  if (!Number.isInteger(people) || people < 1) throw new RangeError('people must be a whole number of at least 1');
  const totalKobo = Math.round(total * 100);
  const baseKobo = Math.floor(totalKobo / people);
  const remainder = totalKobo % people;
  return Array.from({ length: people }, (_, i) => (baseKobo + (i < remainder ? 1 : 0)) / 100);
}
