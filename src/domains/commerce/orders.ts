import { commerceConfig } from "./config";
import type { OrderRecord, OrderStatus } from "./types";

export function canAccessOrder(order: OrderRecord, userId: string, role: "customer" | "admin"): boolean {
  if (role === "admin") {
    return true;
  }
  return order.ownerUserId === userId;
}

export function canDownloadOrderPdf(
  order: OrderRecord,
  userId: string,
  role: "customer" | "admin",
): boolean {
  return canAccessOrder(order, userId, role) && isPaid(order);
}

export function isPaid(order: OrderRecord): boolean {
  return order.status === "PAID";
}

export function orderAmountLabel(order: OrderRecord): string {
  const digits = Math.round(order.amountPyg).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `Gs. ${digits}`;
}

export function defaultOrderAmount(): number {
  return commerceConfig.pricePyg;
}

export function statusLabelEs(status: OrderStatus): string {
  switch (status) {
    case "PENDING_PAYMENT":
      return "Pendiente de pago";
    case "PAID":
      return "Pagado";
    case "PAYMENT_REJECTED":
      return "Pago rechazado";
    case "CANCELLED":
      return "Cancelado";
    default:
      return status;
  }
}
