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
