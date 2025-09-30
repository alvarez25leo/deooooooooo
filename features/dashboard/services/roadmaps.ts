import {
  RoadmapsResponse,
  RelatedRoadmapsResponse,
} from "../interfaces/roadmap";

import { getJSON } from "@/common/https/api";

export async function getUserRoadmaps(
  token: string,
): Promise<RoadmapsResponse> {
  return getJSON<RoadmapsResponse>("/roadmaps/user", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

export async function getRelatedRoadmaps(
  token: string,
  topicId: number,
): Promise<RelatedRoadmapsResponse> {
  return getJSON<RelatedRoadmapsResponse>(`/roadmaps/?topic_id=${topicId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

export async function subscribeToRoadmap(
  token: string,
  roadmapId: number,
): Promise<{ success: boolean; error?: string }> {
  // TODO: Implementar endpoint real de suscripción cuando esté disponible
  // Por ahora simulamos una suscripción exitosa
  console.log(`Simulando suscripción al roadmap ${roadmapId}`);

  // Simular delay de API
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return { success: true };
}

export async function deleteUserRoadmap(
  token: string,
  roadmapId: number,
): Promise<{ success: boolean; error?: string }> {
  // TODO: Implementar endpoint real de eliminación cuando esté disponible
  // Por ahora simulamos una eliminación exitosa
  console.log(`Simulando eliminación del roadmap ${roadmapId}`);

  // Simular delay de API
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return { success: true };
}