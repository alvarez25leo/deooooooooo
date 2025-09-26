import { useState, useEffect } from "react";

import { getRelatedRoadmaps } from "../services/roadmaps";
import { RelatedRoadmap, Roadmap } from "../interfaces/roadmap";

import { CookiesClient } from "@/infrastructure/cookies/cookies.client";
import { CookiesKey } from "@/infrastructure/cookies/cookie-keys";

export function useRelatedRoadmaps(
  topicId: number | null,
  userRoadmaps: Roadmap[] = [],
) {
  const [relatedRoadmaps, setRelatedRoadmaps] = useState<RelatedRoadmap[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!topicId) {
      setRelatedRoadmaps([]);

      return;
    }

    const fetchRelatedRoadmaps = async () => {
      try {
        setLoading(true);
        setError(null);
        const token = CookiesClient.get(CookiesKey.AccessToken);

        if (!token) {
          setError(
            "No se encontró el token de acceso. Por favor, inicia sesión nuevamente.",
          );

          return;
        }

        const response = await getRelatedRoadmaps(token, topicId);

        if (response.roadmaps) {
          // Filtrar roadmaps que el usuario ya tiene suscritos
          const userRoadmapIds = userRoadmaps.map(
            (roadmap) => roadmap.roadmap_id,
          );
          const filteredRoadmaps = response.roadmaps.filter(
            (roadmap) => !userRoadmapIds.includes(roadmap.roadmap_id),
          );

          setRelatedRoadmaps(filteredRoadmaps);
        } else {
          setError("Error al cargar los roadmaps relacionados");
        }
      } catch (err) {
        console.error("Error fetching related roadmaps:", err);
        setError(
          "Error al cargar los roadmaps relacionados. Por favor, intenta nuevamente.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRelatedRoadmaps();
  }, [topicId, userRoadmaps]);

  const removeRoadmap = (roadmapId: number) => {
    setRelatedRoadmaps((prev) =>
      prev.filter((roadmap) => roadmap.roadmap_id !== roadmapId),
    );
  };

  return {
    relatedRoadmaps,
    loading,
    error,
    removeRoadmap,
  };
}
