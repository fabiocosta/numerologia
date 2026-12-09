/**
 * Isolated interface fixture.
 * Values stay empty on purpose. This module does not calculate, does not
 * read the engine, and must not be stored as an analysis.
 */
export const INDICATOR_IDS = [
  "expression",
  "soul",
  "personality",
  "life-path",
  "life-cycles",
  "pinnacles",
  "challenges",
] as const;

export type IndicatorId = (typeof INDICATOR_IDS)[number];

export const indicatorHref: Record<IndicatorId, string> = {
  expression: "/map/expression",
  soul: "/map/soul",
  personality: "/map/personality",
  "life-path": "/map/life-path",
  "life-cycles": "/map/life-cycles",
  pinnacles: "/map/pinnacles",
  challenges: "/map/challenges",
};

type PendingNumber = {
  readonly status: "pending";
  readonly value: null;
};

const pending = { status: "pending", value: null } as const satisfies PendingNumber;

export const demonstrationReading = {
  kind: "demonstration",
  analysis: {
    id: null,
    status: "pending",
  },
  indicators: {
    expression: pending,
    soul: pending,
    personality: pending,
    "life-path": pending,
    "life-cycles": pending,
    pinnacles: pending,
    challenges: pending,
  },
  lifeCycles: {
    cycles: [
      { id: "first", value: null },
      { id: "second", value: null },
      { id: "third", value: null },
    ],
    transitions: [
      { id: "T", label: "T", value: null },
      { id: "T+27", label: "T + 27", value: null },
    ],
    currentCycle: null,
  },
  pinnacles: {
    pinnacles: [
      { id: "first", value: null },
      { id: "second", value: null },
      { id: "third", value: null },
      { id: "fourth", value: null },
    ],
    milestones: [
      { id: "T", label: "T", value: null },
      { id: "T+9", label: "T + 9", value: null },
      { id: "T+18", label: "T + 18", value: null },
    ],
    currentPinnacle: null,
  },
  challenges: {
    challenges: [
      { id: "D1", slot: "first", principal: false, value: null },
      { id: "D2", slot: "second", principal: false, value: null },
      { id: "D3", slot: "principal", principal: true, value: null },
      { id: "D4", slot: "fourth", principal: false, value: null },
    ],
    currentChallenge: null,
  },
} as const;
