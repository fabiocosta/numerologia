/**
 * Central commercial configuration for the Paraguay MVP launch.
 * Values can be overridden by environment variables without editing UI code.
 */

function readPositiveInt(raw: string | undefined, fallback: number): number {
  if (!raw) {
    return fallback;
  }
  const value = Number.parseInt(raw, 10);
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

export const COMMERCE_PRODUCT_CODE = "integral-map" as const;

export const commerceConfig = {
  productCode: COMMERCE_PRODUCT_CODE,
  currency: "PYG" as const,
  /** Configurable launch price in guaraníes. Not a locked commercial decision. */
  pricePyg: readPositiveInt(process.env.INTEGRAL_MAP_PRICE_PYG, 250_000),
  /** Digits only or with country code. Empty until the operator configures it. */
  whatsappNumber: (process.env.WHATSAPP_CONTACT ?? "").trim(),
  paymentRecipient: (
    process.env.PAYMENT_RECIPIENT ??
    "Completar con los datos de recepción del pago (cuenta, titular o medio acordado)."
  ).trim(),
  paymentInstructions: (
    process.env.PAYMENT_INSTRUCTIONS ??
    "Realizá la transferencia o el depósito por el monto exacto. Luego enviá el comprobante por WhatsApp. No subas el comprobante en esta plataforma."
  ).trim(),
  locale: "es" as const,
};

export function formatPyg(amount: number): string {
  const digits = Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `Gs. ${digits}`;
}

export function whatsappHref(message: string): string | null {
  const digits = commerceConfig.whatsappNumber.replace(/\D/g, "");
  if (!digits) {
    return null;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
