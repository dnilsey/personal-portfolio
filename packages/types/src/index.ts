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
