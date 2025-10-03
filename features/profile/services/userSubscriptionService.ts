import { api } from "@/infrastructure/http/api";

export interface UserSubscription {
  subscription_id: number;
  user_id: number;
  frequency: string;
  preferred_time: string | null;
  custom_interval_days: number | null;
  init_date: string;
  end_date: string | null;
  is_active: boolean;
  created_at: string;
  communication_style: string;
  explanation_type: string | null;
  response_detail: "short" | "long" | null;
}

export interface UpdateUserSubscriptionFieldsRequest {
  frequency?: string;
  is_active: boolean;
  communication_style?: string;
  explanation_type?: string;
  response_detail?: "short" | "long";
  name: string;
  voice: "male" | "female";
  reply_by_audio?: boolean;
}

export class UserSubscriptionService {
  static async getUserSubscriptions(): Promise<UserSubscription[]> {
    try {
      const response = await api.get<UserSubscription[]>(
        "/user-subscriptions/user",
      );

      return response.data;
    } catch (error) {
      console.error("Error fetching user subscriptions:", error);
      throw error;
    }
  }

  static async updateUserSubscriptionFields(
    data: UpdateUserSubscriptionFieldsRequest,
  ): Promise<void> {
    try {
      await api.put("/user-subscriptions/fields", data);
    } catch (error) {
      console.error("Error updating user subscription fields:", error);
      throw error;
    }
  }
}
