import GitHub from "@/components/shared/svgs/GitHub";
import LinkedIn from "@/components/shared/svgs/LinkedIn";
import type { SocialPlatform } from "@portfolio/types";
import type { ComponentType } from "react";

// Display name and icon for each platform the API can return.
export const SOCIAL_PLATFORMS: Record<
  SocialPlatform,
  { name: string; Icon: ComponentType<{ className?: string }> }
> = {
  GITHUB: { name: "GitHub", Icon: GitHub },
  LINKEDIN: { name: "LinkedIn", Icon: LinkedIn },
};
