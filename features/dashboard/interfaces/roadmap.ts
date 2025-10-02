export interface WordInfo {
  word_id: number;
  word: string;
  language_code: string;
  progress_state: "new" | "learned" | "omitted";
  times_sent: number;
  times_omitted: number;
  last_status_at: string | null;
  word_text?: string;
  word_meaning?: string;
}

export interface ExamInfo {
  exam_id: number;
  is_completed: boolean;
  completed_at: string | null;
}

export interface Unit {
  unit_id: number;
  roadmap_id: number;
  order: number;
  level: number;
  exam_id: number | null;
  word_info: WordInfo | null;
  exam_info: ExamInfo | null;
  is_completed: boolean;
  completion_percentage: number;
}

export interface UnitsByStatus {
  completed: number[];
  in_progress: number[];
  not_started: number[];
}

export interface Roadmap {
  roadmap_id: number;
  name: string;
  topic_id: number;
  difficulty: "easy" | "medium" | "hard";
  created_by: number | null;
  topic_name: string;
  units: Unit[];
  total_units: number;
  completed_units: number;
  completion_percentage: number;
  units_by_status: UnitsByStatus;
}

export interface RoadmapUnit {
  unit_id: number;
  word_id: number | null;
  roadmap_id: number;
  order: number;
  level: number;
  exam_id: number | null;
  word_text: string;
  word_meaning: string;
}

export interface RelatedRoadmap {
  roadmap_id: number;
  name?: string;
  topic_id: number;
  difficulty: "easy" | "medium" | "hard";
  created_by: number | null;
  roadmap_units: RoadmapUnit[];
}

export interface RelatedRoadmapsResponse {
  roadmaps: RelatedRoadmap[];
  total: number;
  skip: number;
  limit: number;
}

export interface RoadmapsResponse {
  success: boolean;
  error: string | null;
  roadmap_details: Roadmap[];
  current_roadmap_id: number | null;
}
