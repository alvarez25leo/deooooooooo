import {getJSON} from "@/common/http/api";

export type TopicDTO = {
  id: string | number;
  name: string;
};

export async function getTopics(params?: { q?: string; page?: number }) {
  return await getJSON<TopicDTO[]>("/topics", { params });
}