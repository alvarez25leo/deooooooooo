export enum Topic {
  TECNOLOGIA = "tecnologia",
  POLITICA = "politica",
  DERECHO = "derecho",
  SALUD = "salud",
  ARTE = "arte",
  NEGOCIOS = "negocios",
  CIENCIA = "ciencia",
  IDIOMAS = "idiomas",
}

export const TOPIC_LABELS: Record<Topic, string> = {
  [Topic.TECNOLOGIA]: "Tecnología",
  [Topic.POLITICA]: "Política",
  [Topic.DERECHO]: "Derecho",
  [Topic.SALUD]: "Salud",
  [Topic.ARTE]: "Arte",
  [Topic.NEGOCIOS]: "Negocios",
  [Topic.CIENCIA]: "Ciencia",
  [Topic.IDIOMAS]: "Idiomas",
};

export const topicItems = Object.values(Topic).map(
  (id) => ({
    id,
    name: TOPIC_LABELS[id],
  })
);
