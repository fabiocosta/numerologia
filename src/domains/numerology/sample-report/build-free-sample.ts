import { METHODOLOGY_STATUS } from "../engine/index";
import { expressionTeaser, getApprovedExpressionText } from "./expression-catalog";
import { DEMO_READING, formatValue } from "./demo-reading";
import {
  CHALLENGE_0_FULL,
  firstSentence,
  LIFE_PATH_7_FULL,
  PINNACLE_1_FULL,
} from "./locked-source";
import type {
  FreeSampleReport,
  SampleLockedChapter,
  SampleOverviewCard,
  SamplePersonInput,
} from "./types";

export function getCalculationReleaseBlockers(): string[] {
  const blockers: string[] = [];

  if (METHODOLOGY_STATUS !== "approved") {
    blockers.push(
      "La metodología sigue pendiente de aprobación para liberar cálculos a la aplicación.",
    );
  }

  blockers.push("El esquema de versiones (P20) sigue pendiente.");
  blockers.push(
    "Todavía falta la autorización humana para disponibilizar resultados reales en la aplicación.",
  );

  return blockers;
}

function lockedPreview(id: SampleLockedChapter["id"], value: number | readonly number[]): {
  preview: string | null;
  contentStatus: "preview" | "preparing";
} {
  if (id === "life-path" && value === DEMO_READING.lifePath) {
    return { preview: firstSentence(LIFE_PATH_7_FULL), contentStatus: "preview" };
  }

  if (id === "pinnacles" && Array.isArray(value) && value[0] === 1) {
    return { preview: firstSentence(PINNACLE_1_FULL), contentStatus: "preview" };
  }

  if (id === "challenges" && Array.isArray(value) && value.includes(0)) {
    return { preview: firstSentence(CHALLENGE_0_FULL), contentStatus: "preview" };
  }

  return { preview: null, contentStatus: "preparing" };
}

export function buildFreeSampleReport(person: SamplePersonInput): FreeSampleReport {
  const missing = getCalculationReleaseBlockers();
  const expressionBody = getApprovedExpressionText(DEMO_READING.expression);
  if (!expressionBody) {
    throw new Error("Demo Expression text is missing from the approved editorial catalog.");
  }

  const overview: SampleOverviewCard[] = [
    {
      id: "expression",
      access: "free",
      value: DEMO_READING.expression,
      displayValue: formatValue(DEMO_READING.expression),
      teaser: expressionTeaser(DEMO_READING.expression),
      contentStatus: "ready",
    },
    {
      id: "soul",
      access: "locked",
      value: DEMO_READING.soul,
      displayValue: formatValue(DEMO_READING.soul),
      teaser: null,
      contentStatus: "preparing",
    },
    {
      id: "personality",
      access: "locked",
      value: DEMO_READING.personality,
      displayValue: formatValue(DEMO_READING.personality),
      teaser: null,
      contentStatus: "preparing",
    },
    {
      id: "life-path",
      access: "locked",
      value: DEMO_READING.lifePath,
      displayValue: formatValue(DEMO_READING.lifePath),
      teaser: firstSentence(LIFE_PATH_7_FULL),
      contentStatus: "preview",
    },
    {
      id: "life-cycles",
      access: "locked",
      value: DEMO_READING.lifeCycles,
      displayValue: formatValue(DEMO_READING.lifeCycles),
      teaser: null,
      contentStatus: "preparing",
    },
    {
      id: "pinnacles",
      access: "locked",
      value: DEMO_READING.pinnacles,
      displayValue: formatValue(DEMO_READING.pinnacles),
      teaser: firstSentence(PINNACLE_1_FULL),
      contentStatus: "preview",
    },
    {
      id: "challenges",
      access: "locked",
      value: DEMO_READING.challenges,
      displayValue: formatValue(DEMO_READING.challenges),
      teaser: firstSentence(CHALLENGE_0_FULL),
      contentStatus: "preview",
    },
  ];

  const lockedChapters: SampleLockedChapter[] = overview
    .filter((card) => card.access === "locked")
    .map((card) => {
      const { preview, contentStatus } = lockedPreview(
        card.id as SampleLockedChapter["id"],
        card.value,
      );
      return {
        id: card.id as SampleLockedChapter["id"],
        value: card.value,
        displayValue: card.displayValue,
        preview,
        contentStatus,
        locked: true as const,
      };
    });

  return {
    kind: "demonstration",
    title: "Seu Mapa Numerológico",
    person: {
      fullBirthName: person.fullBirthName.trim(),
      birthDate: person.birthDate,
    },
    introduction:
      "Esta es una muestra gratuita de la estructura del mapa. Los números siguientes son de demostración: no fueron calculados a partir de tu nombre o fecha, porque el motor aún no está autorizado a liberar resultados reales a la aplicación.",
    authorization: {
      calculationsLive: false,
      missing,
    },
    overview,
    freeChapter: {
      id: "expression",
      value: DEMO_READING.expression,
      title: "Expresión",
      body: expressionBody,
      contentStatus: "ready",
    },
    lockedChapters,
    commercial: {
      headline: "Descubrí tu mapa numerológico completo.",
      body: "Incluye los siete indicadores, interpretaciones completas cuando estén autorizadas, informe en PDF y acceso a tu cuenta personal. El pago se confirma fuera de la plataforma.",
      cta: "Obtener mi mapa completo",
    },
  };
}
