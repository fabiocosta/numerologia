"use server";

import { redirect } from "next/navigation";

import { commerceConfig, defaultOrderAmount } from "@/domains/commerce";
import { requireAdmin, requireUser } from "@/lib/auth/session";
import {
  createAnalysis,
  createOrder,
  findAnalysisById,
  findOrderById,
  listOrders,
  listOrdersForUser,
  transitionOrder,
} from "@/lib/persistence/repository";

export async function startPurchaseAction(formData: FormData): Promise<void> {
  const user = await requireUser().catch(() => null);
  const fullBirthName = String(formData.get("fullBirthName") ?? "").trim();
  const birthDate = String(formData.get("birthDate") ?? "").trim();
  const yRolesRaw = String(formData.get("yRoles") ?? "{}");

  if (!fullBirthName || !birthDate) {
    redirect("/map/birth");
  }

  if (!user) {
    const params = new URLSearchParams({
      next: "/comprar",
      fullBirthName,
      birthDate,
      yRoles: yRolesRaw,
    });
    redirect(`/cuenta/registro?${params.toString()}`);
  }

  let yRoles: Record<string, "vowel" | "consonant"> = {};
  try {
    yRoles = JSON.parse(yRolesRaw) as Record<string, "vowel" | "consonant">;
  } catch {
    yRoles = {};
  }

  const analysis = await createAnalysis({
    ownerUserId: user.id,
    fullBirthName,
    birthDate,
    yRoles,
  });

  const order = await createOrder({
    ownerUserId: user.id,
    analysisId: analysis.id,
    amountPyg: defaultOrderAmount(),
  });

  redirect(`/pago/${order.id}`);
}

export async function resumePurchaseAction(formData: FormData): Promise<void> {
  const user = await requireUser();
  const fullBirthName = String(formData.get("fullBirthName") ?? "").trim();
  const birthDate = String(formData.get("birthDate") ?? "").trim();
  const yRolesRaw = String(formData.get("yRoles") ?? "{}");

  let yRoles: Record<string, "vowel" | "consonant"> = {};
  try {
    yRoles = JSON.parse(yRolesRaw) as Record<string, "vowel" | "consonant">;
  } catch {
    yRoles = {};
  }

  if (!fullBirthName || !birthDate) {
    redirect("/map/birth");
  }

  const analysis = await createAnalysis({
    ownerUserId: user.id,
    fullBirthName,
    birthDate,
    yRoles,
  });

  const order = await createOrder({
    ownerUserId: user.id,
    analysisId: analysis.id,
    amountPyg: commerceConfig.pricePyg,
  });

  redirect(`/pago/${order.id}`);
}

export async function getOwnedOrder(orderId: string) {
  const user = await requireUser();
  const order = await findOrderById(orderId);
  if (!order || order.ownerUserId !== user.id) {
    return null;
  }
  const analysis = await findAnalysisById(order.analysisId);
  return { order, analysis, user };
}

export async function getMyOrders() {
  const user = await requireUser();
  return listOrdersForUser(user.id);
}

export async function adminListOrders(status?: string) {
  await requireAdmin();
  if (
    status === "PENDING_PAYMENT" ||
    status === "PAID" ||
    status === "PAYMENT_REJECTED" ||
    status === "CANCELLED"
  ) {
    return listOrders({ status });
  }
  return listOrders();
}

export async function adminGetOrder(orderId: string) {
  const admin = await requireAdmin();
  const order = await findOrderById(orderId);
  if (!order) {
    return null;
  }
  const analysis = await findAnalysisById(order.analysisId);
  return { admin, order, analysis };
}

function readOrderId(formData: FormData): string {
  const orderId = String(formData.get("orderId") ?? "").trim();
  if (!orderId || orderId.length > 80) {
    throw new Error("INVALID_ORDER_ID");
  }
  return orderId;
}

function readDecisionNote(formData: FormData): string {
  return String(formData.get("note") ?? "").trim().slice(0, 500);
}

export async function adminConfirmPaymentAction(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const orderId = readOrderId(formData);
  const confirmed = String(formData.get("confirm") ?? "") === "yes";
  if (!confirmed) {
    redirect(`/admin/pedidos/${orderId}?error=confirm`);
  }
  await transitionOrder({
    orderId,
    adminUserId: admin.id,
    nextStatus: "PAID",
    note: readDecisionNote(formData),
  });
  redirect(`/admin/pedidos/${orderId}?ok=paid`);
}

export async function adminRejectPaymentAction(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const orderId = readOrderId(formData);
  await transitionOrder({
    orderId,
    adminUserId: admin.id,
    nextStatus: "PAYMENT_REJECTED",
    note: readDecisionNote(formData),
  });
  redirect(`/admin/pedidos/${orderId}?ok=rejected`);
}

export async function adminCancelOrderAction(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const orderId = readOrderId(formData);
  await transitionOrder({
    orderId,
    adminUserId: admin.id,
    nextStatus: "CANCELLED",
    note: readDecisionNote(formData),
  });
  redirect(`/admin/pedidos/${orderId}?ok=cancelled`);
}
