import { getJSON } from "@/common/https/api";
import { RoadmapsResponse } from "../interfaces/roadmap";

export async function getUserRoadmaps(token: string): Promise<RoadmapsResponse> {
  return getJSON<RoadmapsResponse>("/roadmaps/user", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}
