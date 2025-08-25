export enum CommunicationStyle {
  FORMAL_PROFESSIONAL = "formal_professional",
  FRIENDLY_APPROACHABLE = "friendly_approachable",
  INSPIRATIONAL_MOTIVATIONAL = "inspirational_motivational",
  DIRECT_STRAIGHTFORWARD = "direct_straightforward",
}

// Etiquetas legibles para UI
export const COMMUNICATION_STYLE_LABELS: Record<CommunicationStyle, string> = {
  [CommunicationStyle.FORMAL_PROFESSIONAL]: "Formal y profesional",
  [CommunicationStyle.FRIENDLY_APPROACHABLE]: "Cercano y amistoso",
  [CommunicationStyle.INSPIRATIONAL_MOTIVATIONAL]: "Inspirador / motivador",
  [CommunicationStyle.DIRECT_STRAIGHTFORWARD]: "Directo y al grano",
};

// Items
export const communicationStyleItems = Object.values(CommunicationStyle).map(
  (id) => ({
    id,                                   // <- key a devolver
    name: COMMUNICATION_STYLE_LABELS[id],// <- texto para el usuario
  })
);
