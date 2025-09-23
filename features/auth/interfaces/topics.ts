export interface TopicNode {
  topic_id: number | string;
  name: string;
  sub_topics: TopicNode[];
}

export type TopicsResponse = TopicNode[];