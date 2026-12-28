/** Same-day delivery is offered for orders placed before 2 pm Lagos time (UTC+1, no daylight saving). */
export const CUTOFF_HOUR_LAGOS = 14;

export function isBeforeSameDayCutoff(date) {
  return date.getHours() < CUTOFF_HOUR_LAGOS;
}

export function deliveryPromise(date) {
  return isBeforeSameDayCutoff(date) ? 'Arrives today' : 'Arrives tomorrow';
}
