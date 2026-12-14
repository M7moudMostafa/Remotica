/**
 * Lightweight class name combiner that filters out falsy values.
 */
export function cn(...values) {
  return values.filter((v) => Boolean(v) && v !== true).join(' ');
}
