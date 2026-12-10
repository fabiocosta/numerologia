import assert from "node:assert/strict";
import { test } from "node:test";

import {
  getReadingDraftSnapshot,
  saveBirthDataToStore,
  writeReadingDraft,
} from "./reading-draft-store.ts";

class MemoryStorage {
  private data = new Map<string, string>();

  getItem(key: string): string | null {
    return this.data.has(key) ? (this.data.get(key) as string) : null;
  }

  setItem(key: string, value: string): void {
    this.data.set(key, value);
  }

  removeItem(key: string): void {
    this.data.delete(key);
  }
}

test("reading draft snapshots stay referentially stable across identical reads", () => {
  const storage = new MemoryStorage();
  const globalRef = globalThis as unknown as {
    window?: { sessionStorage: MemoryStorage };
  };
  globalRef.window = { sessionStorage: storage };

  writeReadingDraft(null);
  saveBirthDataToStore({ fullBirthName: "Ana Costa", birthDate: "1990-05-10" });

  const first = getReadingDraftSnapshot();
  const second = getReadingDraftSnapshot();
  assert.ok(first);
  assert.equal(first, second);

  writeReadingDraft(null);
  delete globalRef.window;
});
