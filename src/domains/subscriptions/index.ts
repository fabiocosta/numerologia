export const CYCLES_PRODUCT_CODE = "cycles" as const;

export const CYCLES_CADENCE = "quarterly" as const;

export type CycleSubscription = {
  productCode: typeof CYCLES_PRODUCT_CODE;
  cadence: typeof CYCLES_CADENCE;
  implementation: "pending";
};

/** Shape of the future quarterly plan. Billing is not connected. */
export const cycleSubscription: CycleSubscription = {
  productCode: CYCLES_PRODUCT_CODE,
  cadence: CYCLES_CADENCE,
  implementation: "pending",
};
