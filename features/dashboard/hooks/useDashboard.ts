import { useState, useEffect } from "react";

import { getUserRoadmaps, deleteUserRoadmap } from "../services/roadmaps";
import { Roadmap } from "../interfaces/roadmap";

import { CookiesClient } from "@/infrastructure/cookies/cookies.client";
import { CookiesKey } from "@/infrastructure/cookies/cookie-keys";

export function useDashboard() {
  const [roadmaps, setRoadmaps] = useState<Roadmap[]>([]);
  const [filteredRoadmaps, setFilteredRoadmaps] = useState<Roadmap[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRoadmaps = async () => {
      try {
        setLoading(true);
        const token = CookiesClient.get(CookiesKey.AccessToken);

        if (!token) {
          setError(
            "No se encontró el token de acceso. Por favor, inicia sesión nuevamente.",
          );

          return;
        }

        const response = await getUserRoadmaps(token);

        if (response.success && response.roadmap_details) {
          setRoadmaps(response.roadmap_details);
          setFilteredRoadmaps(response.roadmap_details);
        } else {
          setError(response.error || "Error al cargar los roadmaps");
        }
      } catch (err) {
        console.error("Error fetching roadmaps:", err);
        setError(
          "Error al cargar los roadmaps. Por favor, intenta nuevamente.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRoadmaps();
  }, []);

  const refetch = () => {
    setError(null);
    setLoading(true);
    // Re-trigger the effect
    const token = CookiesClient.get(CookiesKey.AccessToken);

    if (token) {
      getUserRoadmaps(token)
        .then((response) => {
          if (response.success && response.roadmap_details) {
            setRoadmaps(response.roadmap_details);
            setFilteredRoadmaps(response.roadmap_details);
          } else {
            setError(response.error || "Error al cargar los roadmaps");
          }
        })
        .catch((err) => {
          console.error("Error fetching roadmaps:", err);
          setError(
            "Error al cargar los roadmaps. Por favor, intenta nuevamente.",
          );
        })
        .finally(() => {
          setLoading(false);
        });
    }
  };

  const addRoadmap = (newRoadmap: Roadmap) => {
    setRoadmaps((prev) => [...prev, newRoadmap]);
    setFilteredRoadmaps((prev) => [...prev, newRoadmap]);
  };

  const deleteRoadmap = async (roadmapId: number) => {
    try {
      const token = CookiesClient.get(CookiesKey.AccessToken);
      
      if (!token) {
        throw new Error("No se encontró el token de acceso");
      }

      const response = await deleteUserRoadmap(token, roadmapId);
      
      if (response.success) {
        // Eliminar de la lista local
        setRoadmaps((prev) => prev.filter(roadmap => roadmap.roadmap_id !== roadmapId));
        setFilteredRoadmaps((prev) => prev.filter(roadmap => roadmap.roadmap_id !== roadmapId));
        return true;
      } else {
        throw new Error(response.error || "Error al eliminar el roadmap");
      }
    } catch (error) {
      console.error("Error deleting roadmap:", error);
      throw error;
    }
  };

  return {
    roadmaps,
    filteredRoadmaps,
    setFilteredRoadmaps,
    loading,
    error,
    refetch,
    addRoadmap,
    deleteRoadmap,
  };
}
