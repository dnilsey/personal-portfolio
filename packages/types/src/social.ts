export type SocialPlatform = "GITHUB" | "LINKEDIN";

export interface SocialResponse {
  id: number;
  platform: SocialPlatform;
  url: string;
  sortOrder: number;
}

// POST /social
export interface CreateSocialRequest {
  platform: SocialPlatform;
  url: string;
  sortOrder?: number;
}

// PATCH /social/:id
export type UpdateSocialRequest = Partial<CreateSocialRequest>;
