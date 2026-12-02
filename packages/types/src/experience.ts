export interface CreateExperienceRequest {
  title: string;
  company?: string;
  description: string;
  startDate: string; // "YYYY-MM-DD"
  endDate?: string | null; // omit or null = current role
  isLeadership?: boolean; // default false
}
export interface ExperienceResponse {
  id: number;
  title: string;
  company: string | null;
  description: string;
  startDate: string; // "YYYY-MM-DD"
  endDate: string | null; // null = current role
  isLeadership: boolean;
}

export type UpdateExperienceRequest = Partial<CreateExperienceRequest>;
