export enum Frequency {
  DAILY = "daily",
  WEEKLY = "weekly",
}

export const FREQUENCY_LABELS: Record<Frequency, string> = {
  [Frequency.DAILY]: "Diario",
  [Frequency.WEEKLY]: "1 vez por semana",
};

export const frequencyItems = Object.values(Frequency).map((id) => ({
  id,
  name: FREQUENCY_LABELS[id],
}));