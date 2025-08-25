// features/topics/services/get-topics.ts
import axios from "axios";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL!; // ej: https://api.vocaria.pe/api/v1

export type TopicDTO = { id: string | number; name: string };

export async function getTopics1() {
  const { data } = await axios.get<TopicDTO[]>(`${BASE_URL}/topics`, {
    headers: { Accept: "application/json" },
  });
  return data;
}