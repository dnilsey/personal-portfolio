export type ImageResponse = {
  src: string;
  alt: string;
  blurDataURL?: string;
};

export interface ProfileResponse {
  name: string;
  greeting: string;
  headline: string;
  bio: string;
  portrait: ImageResponse | null;
  socials: SocialResponse[];
}

export type SocialPlatform = "GITHUB" | "LINKEDIN";

export interface SocialResponse {
  id: number;
  platform: SocialPlatform;
  url: string;
  sortOrder: number;
}

// Calculated from the experiences and projects tables. A stat is null while
// its table is empty, so the web app can show a fallback instead of 0.
export interface StatsResponse {
  yearsBuildingSoftware: number | null;
  teamLeadRoles: number | null;
  productionAppsShipped: number | null;
}

// ---------- Requests ----------
// Bodies the API accepts. The API's DTO classes implement these and add the
// validation rules.

// POST /auth/login
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  expiresIn: number; // seconds until the token expires
}

// POST /images (multipart: the file plus these fields)
export interface CreateImageRequest {
  alt: string;
}

export interface UploadedImageResponse {
  id: number; // use as portraitId or aboutImageId in PATCH /profile
  url: string;
  alt: string;
}

// PATCH /profile
export interface UpdateProfileRequest {
  name?: string;
  greeting?: string;
  headline?: string;
  bio?: string;
  aboutParagraphs?: string[];
  email?: string;
  location?: string;
  openToWork?: boolean;
  portraitId?: number | null;
  aboutImageId?: number | null;
}

// POST /social
export interface CreateSocialRequest {
  platform: SocialPlatform;
  url: string;
  sortOrder?: number;
}

// PATCH /social/:id
export type UpdateSocialRequest = Partial<CreateSocialRequest>;
