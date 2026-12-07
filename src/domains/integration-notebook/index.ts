export const NOTEBOOK_VISIBILITY = "private" as const;

export type NotebookAuthor = "user";

export type NotebookEntryKind =
  | "free"
  | "guided"
  | "reflection-theme"
  | "intention"
  | "quarterly-review";

export type NotebookEntry = {
  id: string;
  ownerUserId: string;
  kind: NotebookEntryKind;
  body: string;
  visibility: typeof NOTEBOOK_VISIBILITY;
  author: NotebookAuthor;
  createdAt: string;
  themeId: string | null;
  perceptionLabel: string | null;
};

export type NotebookEntryInput = {
  id: string;
  ownerUserId: string;
  kind: NotebookEntryKind;
  body: string;
  createdAt: string;
  themeId?: string | null;
  perceptionLabel?: string | null;
};

const ISO_DATE_TIME =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/;

export class NotebookPrivacyError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NotebookPrivacyError";
  }
}

export function createNotebookEntry(input: NotebookEntryInput): NotebookEntry {
  if (input.id.trim() === "" || input.ownerUserId.trim() === "") {
    throw new NotebookPrivacyError("A notebook entry requires an id and an owner.");
  }

  if (!ISO_DATE_TIME.test(input.createdAt)) {
    throw new NotebookPrivacyError("createdAt must be an ISO-8601 date-time.");
  }

  return {
    id: input.id,
    ownerUserId: input.ownerUserId,
    kind: input.kind,
    body: input.body,
    visibility: NOTEBOOK_VISIBILITY,
    author: "user",
    createdAt: input.createdAt,
    themeId: input.themeId ?? null,
    perceptionLabel: input.perceptionLabel ?? null,
  };
}

export function assertUserAuthored(author: string): void {
  if (author !== "user") {
    throw new NotebookPrivacyError(
      "Notebook records can only be written by the user. The assistant cannot create or modify them.",
    );
  }
}
