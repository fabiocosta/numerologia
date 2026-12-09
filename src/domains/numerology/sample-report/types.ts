export const SAMPLE_INDICATOR_IDS = [
  "expression",
  "soul",
  "personality",
  "life-path",
  "life-cycles",
  "pinnacles",
  "challenges",
] as const;

export type SampleIndicatorId = (typeof SAMPLE_INDICATOR_IDS)[number];

export type SampleAccess = "free" | "locked";

export type SampleContentStatus = "ready" | "preview" | "preparing";

export type SamplePersonInput = {
  fullBirthName: string;
  birthDate: string;
};

export type SampleOverviewCard = {
  id: SampleIndicatorId;
  access: SampleAccess;
  value: number | readonly number[];
  displayValue: string;
  teaser: string | null;
  contentStatus: SampleContentStatus;
};

export type SampleFreeChapter = {
  id: "expression";
  value: number;
  title: string;
  body: string;
  contentStatus: "ready";
};

export type SampleLockedChapter = {
  id: Exclude<SampleIndicatorId, "expression">;
  value: number | readonly number[];
  displayValue: string;
  preview: string | null;
  contentStatus: "preview" | "preparing";
  locked: true;
};

export type FreeSampleReport = {
  kind: "demonstration";
  title: string;
  person: SamplePersonInput;
  introduction: string;
  authorization: {
    calculationsLive: false;
    missing: readonly string[];
  };
  overview: readonly SampleOverviewCard[];
  freeChapter: SampleFreeChapter;
  lockedChapters: readonly SampleLockedChapter[];
  commercial: {
    headline: string;
    body: string;
    cta: string;
  };
};

/** Distinctive locked passages that must never appear in a free-sample payload. */
export const LOCKED_CONTENT_MARKERS = [
  "Contato com outras pessoas devolve escala",
  "Sem esse contato, o olhar se estreita",
  "Decoz o trata como desafio comum",
  "A oportunidade, nessa leitura, chega junto com a necessidade de sustentá-la por conta própria",
] as const;
