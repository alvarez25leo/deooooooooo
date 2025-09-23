import { BASE_URL, AXIOS_HEADERS } from "@/common/config/config";
import axios from "axios";

export interface RegisterSubscriptionDTO {
  user_id: string;
  subscription_id: string;
  topic_ids: number[];
  frequency: "daily" | "weekly" | "monthly";
  response_detail: "short" | "long";
  explanation_type: "direct" | "detailed";
  communication_style: string;
  language: string;
  new_topic?: string;
}

export async function registerSubscription(subscriptions: RegisterSubscriptionDTO) {
  const { data } = await axios.post(
    `${BASE_URL}/user-subscriptions/upsert`,
    subscriptions,
    { headers: AXIOS_HEADERS }
  );
  return data;
}
