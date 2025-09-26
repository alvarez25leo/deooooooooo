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
  response_detail: string | null;
}

export class UserSubscriptionService {
  static async getUserSubscriptions(): Promise<UserSubscription[]> {
    try {
      const response = await api.get<UserSubscription[]>('/user-subscriptions/user');
      return response.data;
    } catch (error) {
      console.error('Error fetching user subscriptions:', error);
      throw error;
    }
  }
}
