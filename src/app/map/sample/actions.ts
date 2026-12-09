"use server";

import {
  buildFreeSampleReport,
  registerSampleInterest,
  type FreeSampleReport,
  type SamplePersonInput,
} from "@/domains/numerology/sample-report";

export async function loadFreeSampleReport(
  person: SamplePersonInput,
): Promise<FreeSampleReport | { error: "missing_person" }> {
  const name = person.fullBirthName.trim();
  if (!name || !person.birthDate) {
    return { error: "missing_person" };
  }

  return buildFreeSampleReport({
    fullBirthName: name,
    birthDate: person.birthDate,
  });
}

export async function submitSampleInterest(email: string) {
  return registerSampleInterest(email);
}
