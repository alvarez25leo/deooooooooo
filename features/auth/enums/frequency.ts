export enum Frequency {
  DAILY = "daily",
  WEEKLY = "weekly",
  BIWEEKLY = "biweekly",
  INTERDIARY = "interdiary",
  WEEKEND = "weekend",
}

export const FREQUENCY_LABELS: Record<Frequency, string> = {
  [Frequency.DAILY]: "Diario",
  [Frequency.WEEKLY]: "1 vez por semana",
  [Frequency.BIWEEKLY]: "2 veces por semana",
  [Frequency.INTERDIARY]: "Interdiario",
  [Frequency.WEEKEND]: "Fines de semana",
};

export const frequencyItems = Object.values(Frequency).map((id) => ({
  id,
  name: FREQUENCY_LABELS[id],
}));