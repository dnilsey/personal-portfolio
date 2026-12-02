import type { ProfileResponse } from "@portfolio/types";
import { apiFetch } from "@/lib/interceptor";

// The site owner's row in the API's profile table.
const PROFILE_ID = 1;

export async function getProfile(): Promise<ProfileResponse> {
  try {
    const profile = await apiFetch<ProfileResponse>(`/profile/${PROFILE_ID}`, {
      next: { revalidate: 60, tags: ["profile"] },
    });
    // A response cached before `socials` was added won't have it.
    return { ...profile, socials: profile.socials ?? FALLBACK_PROFILE.socials };
  } catch (error) {
    console.error("[getProfile] API failed, using fallback:", error);
    return FALLBACK_PROFILE;
  }
}

export const FALLBACK_PROFILE: ProfileResponse = {
  name: "Nilsey Diaz",
  greeting: "Hello, I'm",
  headline: "Software Engineer & Team Lead",
  bio: "I'm a Software Engineer and Team Lead with 7+ years of experience building web and mobile products end to end, from React, Next.js, and React Native front ends to Node.js APIs and AWS infrastructure. I lead Agile teams, work directly with international clients, and take products from architecture through deployment.",
  portrait: {
    src: "/images/landing-page-portrait.webp",
    alt: "Portrait of Nilsey Diaz",
  },
  socials: [
    {
      id: 1,
      platform: "GITHUB",
      url: "https://github.com/dnilsey",
      sortOrder: 0,
    },
    {
      id: 2,
      platform: "LINKEDIN",
      url: "https://www.linkedin.com/in/nilsey-diaz-359041165",
      sortOrder: 1,
    },
  ],
  aboutImage: {
    src: "/images/about-page-image.jpg",
    alt: "About Image",
  },
  aboutParagraphs: [
    "I've spent 7+ years building web and mobile products, from the interface people use to the APIs and cloud services behind it. I currently lead a front-end team at GSS Lab, and before that I was a Full Stack Team Lead at Klaudsol.",
    "I care about shipping reliable software and helping the people around me do their best work, whether that's mentoring a developer, planning a sprint, or clarifying requirements directly with a client.",
  ],
};
