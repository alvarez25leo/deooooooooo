import {getJSON} from "@/common/https/api";

export async function getTopics() {
  return await getJSON<any>("topics");
}