import type { SkillSummary } from "./skills";

export interface FocusAreaResponse {
  id: number;
  title: string;
  description: string;
  sortOrder: number;
  skills: SkillSummary[];
}

export interface CreateFocusAreaRequest {
  title: string;
  description: string;
  sortOrder?: number;
}

export type UpdateFocusAreaRequest = Partial<CreateFocusAreaRequest>;
