export interface UserTopic {
  topic_id: number;
  topic_name: string;
}

export interface UserTopicsResponse {
  success: boolean;
  error: string | null;
  topics: UserTopic[];
}

export interface Topic {
  topic_id: number;
  name: string;
  created_by?: number | null;
  description?: string;
  users_joined?: number;
  image_url?: string;
  // Legacy field for backward compatibility
  user_count?: number;
}

export interface AllTopicsResponse {
  topics: Topic[];
}
