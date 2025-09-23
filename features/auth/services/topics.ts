import {getJSON} from "@/common/https/api";

export async function getTopics(user_id: string) {
  return await getJSON<any>(`topics?user_id=${user_id}`);
}