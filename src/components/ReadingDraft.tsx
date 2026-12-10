"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import {
  getReadingDraftServerSnapshot,
  getReadingDraftSnapshot,
  saveBirthDataToStore,
  saveYRolesToStore,
  subscribeReadingDraft,
  type BirthDraft,
  type YRole,
} from "@/lib/reading-draft-store";

export type { BirthDraft, YRole };

type ReadingDraftContextValue = {
  draft: BirthDraft | null;
  saveBirthData: (input: { fullBirthName: string; birthDate: string }) => void;
  saveYRoles: (roles: Record<number, YRole>) => void;
};

const ReadingDraftContext = createContext<ReadingDraftContextValue | null>(null);

export function ReadingDraftProvider({ children }: { children: ReactNode }) {
  const draft = useSyncExternalStore(
    subscribeReadingDraft,
    getReadingDraftSnapshot,
    getReadingDraftServerSnapshot,
  );

  const saveBirthData = useCallback((input: { fullBirthName: string; birthDate: string }) => {
    saveBirthDataToStore(input);
  }, []);

  const saveYRoles = useCallback((roles: Record<number, YRole>) => {
    saveYRolesToStore(roles);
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
