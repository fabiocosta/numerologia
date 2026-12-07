export type ReportProduct = "integral-map" | "cycles";

export type ReportVersionStamp = {
  product: ReportProduct;
  methodologyId: string;
  methodologyVersion: string;
  calculationVersion: string;
};

export class ReportVersionError extends Error {
  constructor() {
    super(
      "A report must keep the methodology id, the methodology version, and the calculation version.",
    );
    this.name = "ReportVersionError";
  }
}

function present(value: string | undefined): value is string {
  return typeof value === "string" && value.trim() !== "";
}

/**
 * Version stamp only. PDF rendering is intentionally absent.
 * Callers must also pass the engine approval gate before a real report exists.
 */
export function createReportVersionStamp(
  input: Partial<ReportVersionStamp> & Pick<ReportVersionStamp, "product">,
): ReportVersionStamp {
  if (
    !present(input.methodologyId) ||
    !present(input.methodologyVersion) ||
    !present(input.calculationVersion)
  ) {
    throw new ReportVersionError();
  }

  return {
    product: input.product,
    methodologyId: input.methodologyId,
    methodologyVersion: input.methodologyVersion,
    calculationVersion: input.calculationVersion,
  };
}
