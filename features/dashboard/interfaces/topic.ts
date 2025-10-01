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
  description?: string;
  image_url?: string;
  user_count?: number;
}

export interface AllTopicsResponse {
  topics: Topic[];
}
