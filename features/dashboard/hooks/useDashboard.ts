import { useState, useEffect } from "react";

import { getUserRoadmaps } from "../services/roadmaps";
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

  return {
    roadmaps,
    filteredRoadmaps,
    setFilteredRoadmaps,
    loading,
    error,
    refetch,
    addRoadmap,
  };
}
