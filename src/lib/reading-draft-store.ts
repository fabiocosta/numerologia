export type YRole = "vowel" | "consonant";

export type BirthDraft = {
  fullBirthName: string;
  birthDate: string;
  yRoles: Record<number, YRole>;
};

const STORAGE_KEY = "numerologia.reading-draft";

const listeners = new Set<() => void>();

/** Stable snapshot for useSyncExternalStore — must not allocate on every read. */
let cachedDraft: BirthDraft | null = null;
let cachedRaw: string | null = null;
let hasRead = false;

function emit(): void {
  for (const listener of listeners) {
    listener();
  }
}

function parseDraft(raw: string | null): BirthDraft | null {
  if (!raw) {
    return null;
  }
  try {
    const parsed = JSON.parse(raw) as BirthDraft;
    if (!parsed.fullBirthName || !parsed.birthDate) {
      return null;
    }
    return {
      fullBirthName: parsed.fullBirthName,
      birthDate: parsed.birthDate,
      yRoles: parsed.yRoles ?? {},
    };
  } catch {
    return null;
  }
}

function draftsEqual(a: BirthDraft | null, b: BirthDraft | null): boolean {
  if (a === b) {
    return true;
  }
  if (!a || !b) {
    return false;
  }
  return (
    a.fullBirthName === b.fullBirthName &&
    a.birthDate === b.birthDate &&
    JSON.stringify(a.yRoles) === JSON.stringify(b.yRoles)
  );
}

export function subscribeReadingDraft(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getReadingDraftSnapshot(): BirthDraft | null {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = window.sessionStorage.getItem(STORAGE_KEY);
  if (hasRead && raw === cachedRaw) {
    return cachedDraft;
  }

  const next = parseDraft(raw);
  hasRead = true;
  cachedRaw = raw;
  if (draftsEqual(cachedDraft, next)) {
    return cachedDraft;
  }
  cachedDraft = next;
  return cachedDraft;
}

export function getReadingDraftServerSnapshot(): BirthDraft | null {
  return null;
}

export function writeReadingDraft(draft: BirthDraft | null): void {
  if (typeof window === "undefined") {
    return;
  }

  if (!draft) {
    window.sessionStorage.removeItem(STORAGE_KEY);
    cachedRaw = null;
    cachedDraft = null;
    hasRead = true;
    emit();
    return;
  }

  const raw = JSON.stringify(draft);
  window.sessionStorage.setItem(STORAGE_KEY, raw);
  cachedRaw = raw;
  cachedDraft = draft;
  hasRead = true;
  emit();
}

export function saveBirthDataToStore(input: {
  fullBirthName: string;
  birthDate: string;
}): void {
  const current = getReadingDraftSnapshot();
  writeReadingDraft({
    fullBirthName: input.fullBirthName,
    birthDate: input.birthDate,
    yRoles: current?.fullBirthName === input.fullBirthName ? current.yRoles : {},
  });
}

export function saveYRolesToStore(roles: Record<number, YRole>): void {
  const current = getReadingDraftSnapshot();
  if (!current) {
    return;
  }
  writeReadingDraft({ ...current, yRoles: roles });
}
