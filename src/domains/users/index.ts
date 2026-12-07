/** Personal records stay private. Authentication is not implemented yet. */
export const PERSONAL_RECORD_VISIBILITY = "private" as const;

export type UserId = string;

export type PersonalRecordOwnership = {
  ownerUserId: UserId;
  visibility: typeof PERSONAL_RECORD_VISIBILITY;
};

export function ownPersonalRecord(ownerUserId: UserId): PersonalRecordOwnership {
  if (ownerUserId.trim() === "") {
    throw new Error("A personal record requires an owner.");
  }

  return {
    ownerUserId,
    visibility: PERSONAL_RECORD_VISIBILITY,
  };
}
