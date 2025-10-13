export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "Vocaria",
  description: "Vocaria te envía microlecciones por WhatsApp: palabras y conceptos (inglés/español) con ejemplos reales. Aprende sin apps nuevas y sin presión.",
  url: "https://vocaria.pe",
  ogImage: "https://vocaria.pe/og/vocaria-share.webp",
  creator: "@vocaria",
  keywords: [
    "microaprendizaje",
    "WhatsApp",
    "aprender inglés",
    "vocabulario",
    "educación",
    "microlecciones",
    "aprendizaje móvil",
    "español",
    "conceptos",
    "ejemplos reales"
  ],
  locales: ["es", "en"],
  defaultLocale: "es"
};

// Configuraciones SEO por idioma
export const seoConfig = {
  es: {
    title: "Vocaria: microaprendizaje diario por WhatsApp | Aprende sin buscar",
    description: "Vocaria te envía microlecciones por WhatsApp: palabras y conceptos (inglés/español) con ejemplos reales. Aprende sin apps nuevas y sin presión.",
    ogTitle: "Vocaria: microaprendizaje diario por WhatsApp",
    ogDescription: "Microlecciones breves con ejemplos reales. Aprende sin buscar.",
    twitterTitle: "Vocaria: microaprendizaje diario por WhatsApp",
    twitterDescription: "Aprende palabras y conceptos útiles directo en WhatsApp."
  },
  en: {
    title: "Vocaria: Daily Microlearning via WhatsApp | Learn Without Searching",
    description: "Vocaria sends you micro-lessons via WhatsApp: words and concepts (English/Spanish) with real examples. Learn without new apps and without pressure.",
    ogTitle: "Vocaria: Daily Microlearning via WhatsApp",
    ogDescription: "Brief micro-lessons with real examples. Learn without searching.",
    twitterTitle: "Vocaria: Daily Microlearning via WhatsApp",
    twitterDescription: "Learn useful words and concepts directly on WhatsApp."
  }
};