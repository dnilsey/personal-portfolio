import type { ImageResponse } from "./image";
import type { SocialResponse } from "./social";

export interface ProfileResponse {
  name: string;
  greeting: string;
  headline: string;
  bio: string;
  portrait: ImageResponse | null;
  socials: SocialResponse[];
  aboutImage: ImageResponse | null;
  aboutParagraphs: string[];
  email: string;
  location: string;
  openToWork: boolean;
}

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
