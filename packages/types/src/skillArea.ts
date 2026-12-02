export interface SkillAreaResponse {
  id: number;
  slug: string;
  label: string;
  description: string;
  isPrimary: boolean;
  sortOrder: number;
}

export interface CreateSkillAreaRequest {
  slug: string;
  label: string;
  description: string;
  isPrimary?: boolean;
  sortOrder?: number;
}

export type UpdateSkillAreaRequest = Partial<CreateSkillAreaRequest>;
