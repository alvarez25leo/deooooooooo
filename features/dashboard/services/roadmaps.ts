import {
  RoadmapsResponse,
  RelatedRoadmapsResponse,
} from "../interfaces/roadmap";
import { UserTopic, UserTopicsResponse, Topic } from "../interfaces/topic";

import { api, delJSON, getJSON, postJSON } from "@/common/https/api";

export async function getUserTopics(token: string): Promise<UserTopic[]> {
  return getJSON<UserTopic[]>("/user-subscriptions/topics", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

export async function getAllTopics(token: string): Promise<Topic[]> {
  console.log(
    "📡 getAllTopics: Llamando a /api/topics con token:",
    token ? "✓" : "✗",
  );
  try {
    // Usar la ruta API local como proxy para evitar problemas de CORS
    const result = await api.get("/topics", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log("📡 getAllTopics: Respuesta exitosa:", result);
    return result.data;
  } catch (error) {
    console.error("📡 getAllTopics: Error en la llamada:", error);
    throw error;
  }
}

export async function subscribeToTopic(
  token: string,
  topicId: number,
): Promise<{ success: boolean; error?: string }> {
  console.log("📡 subscribeToTopic: Suscribiendo a topic:", topicId);
  try {
    // Usar la ruta API local como proxy para evitar problemas de CORS

    const result = await postJSON<{ success: boolean; error?: string }>(
      `/user-subscriptions/topics/${topicId}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    console.log("📡 subscribeToTopic: Suscripción exitosa:", result);
    return result;
  } catch (error) {
    console.error("📡 subscribeToTopic: Error en la suscripción:", error);
    throw error;
  }
}

export async function getUserRoadmaps(
  token: string,
  topicId: number,
): Promise<RoadmapsResponse> {
  return getJSON<RoadmapsResponse>(`/roadmaps/user/${topicId}`, {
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
  console.log("📡 subscribeToRoadmap: Suscribiendo a roadmap:", roadmapId);
  try {
    const result = await postJSON<{ success: boolean; error?: string }>(
      `/user-subscriptions/roadmaps/${roadmapId}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    console.log("📡 subscribeToRoadmap: Suscripción exitosa:", result);
    return result;
  } catch (error) {
    console.error("📡 subscribeToRoadmap: Error en la suscripción:", error);
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Error al suscribirse al roadmap",
    };
  }
}

export async function deleteUserRoadmap(
  token: string,
  roadmapId: number,
): Promise<{ success: boolean; error?: string }> {
  console.log("📡 deleteUserRoadmap: Eliminando roadmap:", roadmapId);
  try {
    // Usar la ruta API local como proxy para evitar problemas de CORS
    await delJSON(`/api/user-subscriptions/roadmaps/${roadmapId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log(
      "📡 deleteUserRoadmap: Roadmap eliminado exitosamente:",
      roadmapId,
    );
    return { success: true };
  } catch (error) {
    console.error("📡 deleteUserRoadmap: Error al eliminar roadmap:", error);
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Error al eliminar el roadmap",
    };
  }
}
