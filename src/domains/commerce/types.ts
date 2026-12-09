export type UserRole = "customer" | "admin";

export type OrderStatus =
  | "PENDING_PAYMENT"
  | "PAID"
  | "PAYMENT_REJECTED"
  | "CANCELLED";

export type AccountRecord = {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  role: UserRole;
  createdAt: string;
};

export type AnalysisRecord = {
  id: string;
  ownerUserId: string;
  fullBirthName: string;
  birthDate: string;
  yRoles: Record<string, "vowel" | "consonant">;
  kind: "demonstration";
  createdAt: string;
};

export type OrderRecord = {
  id: string;
  publicNumber: string;
  ownerUserId: string;
  analysisId: string;
  productCode: "integral-map";
  amountPyg: number;
  currency: "PYG";
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  paidAt: string | null;
  decidedByAdminId: string | null;
  decisionNote: string | null;
};

export type AdminAuditRecord = {
  id: string;
  orderId: string;
  adminUserId: string;
  action: "confirm_payment" | "reject_payment" | "cancel_order";
  previousStatus: OrderStatus;
  nextStatus: OrderStatus;
  createdAt: string;
  note: string | null;
};

export type SessionRecord = {
  id: string;
  userId: string;
  createdAt: string;
  expiresAt: string;
};
