/**
 * Pythagorean numerology family.
 * No arithmetic rule is approved. See docs/METHODOLOGY_SPEC.md.
 */
export const METHODOLOGY_ID = "pythagorean";

export type MethodologyStatus = "pending" | "approved";

export const METHODOLOGY_STATUS: MethodologyStatus = "pending";

export class MethodologyNotApprovedError extends Error {
  constructor() {
    super(
      "Numerology calculations are blocked until the methodology is approved. See docs/METHODOLOGY_SPEC.md.",
    );
    this.name = "MethodologyNotApprovedError";
  }
}

export function assertMethodologyApproved(): void {
  if (METHODOLOGY_STATUS !== "approved") {
    throw new MethodologyNotApprovedError();
  }
}
