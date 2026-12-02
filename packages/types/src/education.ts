export interface EducationResponse {
  id: number;
  degree: string;
  school: string;
  startYear: number | null;
  endYear: number | null;
  sortOrder: number;
}

export interface CreateEducationRequest {
  degree: string;
  school: string;
  startYear?: number | null;
  endYear?: number | null;
  sortOrder?: number;
}

export type UpdateEducationRequest = Partial<CreateEducationRequest>;
