import type {
  AccountRecord,
  AdminAuditRecord,
  AnalysisRecord,
  OrderRecord,
  SessionRecord,
} from "@/domains/commerce/types";

export type CommerceStoreData = {
  users: AccountRecord[];
  sessions: SessionRecord[];
  analyses: AnalysisRecord[];
  orders: OrderRecord[];
  audits: AdminAuditRecord[];
};

export function emptyStore(): CommerceStoreData {
  return {
    users: [],
    sessions: [],
    analyses: [],
    orders: [],
    audits: [],
  };
}

/** In-memory store used by tests. Not shared across Node workers. */
let memory = emptyStore();

export function getMemoryStore(): CommerceStoreData {
  return memory;
}

export function setMemoryStore(next: CommerceStoreData): void {
  memory = next;
}

export function resetMemoryStore(): void {
  memory = emptyStore();
}
