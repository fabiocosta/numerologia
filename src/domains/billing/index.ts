export const SUPPORTED_CURRENCIES = ["BRL", "PYG", "USD"] as const;

export type CurrencyCode = (typeof SUPPORTED_CURRENCIES)[number];

export type BillingMode = "one-time" | "recurring";

export type CommercialProduct = {
  code: "integral-map" | "cycles";
  billingMode: BillingMode;
};

export const COMMERCIAL_PRODUCTS = [
  { code: "integral-map", billingMode: "one-time" },
  { code: "cycles", billingMode: "recurring" },
] as const satisfies readonly CommercialProduct[];

/**
 * A future payment adapter. No provider is registered and no charge exists.
 */
export type PaymentProvider = {
  readonly id: string;
  readonly supportedCurrencies: readonly CurrencyCode[];
};

export const paymentProviders: readonly PaymentProvider[] = [];
