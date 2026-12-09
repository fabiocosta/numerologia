"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type YRole = "vowel" | "consonant";

export type BirthDraft = {
  fullBirthName: string;
  birthDate: string;
  yRoles: Record<number, YRole>;
};

type ReadingDraftContextValue = {
  draft: BirthDraft | null;
  saveBirthData: (input: { fullBirthName: string; birthDate: string }) => void;
  saveYRoles: (roles: Record<number, YRole>) => void;
};

const STORAGE_KEY = "numerologia.reading-draft";
const ReadingDraftContext = createContext<ReadingDraftContextValue | null>(null);
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) {
    listener();
  }
}

function readStoredDraft(): BirthDraft | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }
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

function writeStoredDraft(draft: BirthDraft | null): void {
  if (!draft) {
    window.sessionStorage.removeItem(STORAGE_KEY);
  } else {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  }
  emit();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function ReadingDraftProvider({ children }: { children: ReactNode }) {
  const draft = useSyncExternalStore(
    subscribe,
    readStoredDraft,
    () => null,
  );

  const saveBirthData = useCallback((input: { fullBirthName: string; birthDate: string }) => {
    const current = readStoredDraft();
    writeStoredDraft({
      fullBirthName: input.fullBirthName,
      birthDate: input.birthDate,
      yRoles: current?.fullBirthName === input.fullBirthName ? current.yRoles : {},
    });
  }, []);

  const saveYRoles = useCallback((roles: Record<number, YRole>) => {
    const current = readStoredDraft();
    if (!current) {
      return;
    }
    writeStoredDraft({ ...current, yRoles: roles });
  }, []);

  return (
    <ReadingDraftContext.Provider value={{ draft, saveBirthData, saveYRoles }}>
      {children}
    </ReadingDraftContext.Provider>
  );
}

export function useReadingDraft(): ReadingDraftContextValue {
  const value = useContext(ReadingDraftContext);
  if (!value) {
    throw new Error("ReadingDraftProvider is missing.");
  }
  return value;
}
