import axios from "axios";
import { BASE_URL, AXIOS_HEADERS } from "@/common/config/config";
import { TopicsResponse } from "@/features/auth/interfaces/topics";

export async function getTopics() {
  const { data } = await axios.get<TopicsResponse>(`${BASE_URL}/topics/`, {
    headers: AXIOS_HEADERS,
  });
  return data;
}