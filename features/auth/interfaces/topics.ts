export interface TopicNode {
  topic_id: number;
  name: string;
  sub_topics: TopicNode[];
}

export type TopicsResponse = TopicNode[];