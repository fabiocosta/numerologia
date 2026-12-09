import type { AccountRecord } from "@/domains/commerce/types";

export type PublicAccount = {
  id: string;
  email: string;
  name: string;
  role: AccountRecord["role"];
  createdAt: string;
};

export function toPublicAccount(user: AccountRecord): PublicAccount {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    createdAt: user.createdAt,
  };
}
