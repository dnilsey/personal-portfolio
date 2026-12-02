export type SocialPlatform = "GITHUB" | "LINKEDIN";

export interface SocialResponse {
  id: number;
  platform: SocialPlatform;
  url: string;
  sortOrder: number;
}

export interface CreateSocialRequest {
  platform: SocialPlatform;
  url: string;
  sortOrder?: number;
}

export type UpdateSocialRequest = Partial<CreateSocialRequest>;
