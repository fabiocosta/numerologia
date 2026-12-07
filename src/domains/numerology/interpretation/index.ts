export type InterpretationLocale = "pt" | "es" | "en";

export type InterpretationRequest = {
  methodologyId: string;
  methodologyVersion: string;
  topic: string;
  value: number;
  locale: InterpretationLocale;
};

/**
 * Editorial texts live here, apart from the calculation engine.
 * The catalog stays empty until the methodology and the copy are approved.
 */
export const interpretationCatalog = [] as const;

export function findInterpretation(_request: InterpretationRequest): null {
  return null;
}
