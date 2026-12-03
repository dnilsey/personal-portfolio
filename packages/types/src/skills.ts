export type SkillLevel = "EXPERT" | "ADVANCED" | "PROFICIENT";

export interface SkillSummary {
  name: string;
  slug: string;
}

export interface SkillResponse extends SkillSummary {
  id: number;
  level: SkillLevel;
  years: number;
  summary: string;
  highlights: string[];
  demo: string | null;
  sortOrder: number;
  areaId: number;
  focusAreaId: number | null;
  focusSortOrder: number;
}

export interface CreateSkillRequest {
  slug: string;
  name: string;
  level: SkillLevel;
  years: number;
  summary: string;
  highlights: string[];
  demo?: string | null;
  sortOrder?: number;
  areaId: number;
  focusAreaId?: number | null;
  focusSortOrder?: number;
}

export type UpdateSkillRequest = Partial<CreateSkillRequest>;
