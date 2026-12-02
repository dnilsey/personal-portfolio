export type LanguageProficiency =
  | "NATIVE"
  | "FLUENT"
  | "PROFESSIONAL"
  | "CONVERSATIONAL";

export interface LanguageResponse {
  id: number;
  name: string;
  proficiency: LanguageProficiency;
  sortOrder: number;
}

export interface CreateLanguageRequest {
  name: string;
  proficiency: LanguageProficiency;
  sortOrder?: number;
}

export type UpdateLanguageRequest = Partial<CreateLanguageRequest>;
