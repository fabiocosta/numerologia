/**
 * Fixed demonstration numbers. They are not derived from the visitor's name
 * or birth date and must not be presented as a live calculation.
 */
export const DEMO_READING = {
  expression: 8,
  soul: 5,
  personality: 3,
  lifePath: 7,
  lifeCycles: [2, 4, 6] as const,
  pinnacles: [1, 5, 9, 11] as const,
  challenges: [1, 2, 0, 4] as const,
} as const;

export function formatValue(value: number | readonly number[]): string {
  if (typeof value === "number") {
    return String(value);
  }
  return value.join(" · ");
}
