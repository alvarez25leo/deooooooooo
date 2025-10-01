import axios from "axios";

import { BASE_URL, AXIOS_HEADERS } from "@/common/config/config";
import { TopicsResponse } from "@/features/auth/interfaces/topics";

export async function getTopics(user_id: string | null) {
  const { data } = await axios.get<TopicsResponse>(
    `${BASE_URL}/topics/?user_id=${user_id ?? ""}`,
    {
      headers: AXIOS_HEADERS,
    },
  );

  return data;
}
