import type { ProfileResponse } from "@portfolio/types";
import { apiFetch } from "@/lib/interceptor";

export async function getProfile(): Promise<ProfileResponse> {
  try {
    const profile = await apiFetch<ProfileResponse>("/profile", {
      next: { revalidate: 60, tags: ["profile"] },
    });
    // A response cached before a field was added won't have it.
    return { ...FALLBACK_PROFILE, ...profile };
  } catch (error) {
    console.error("[getProfile] API failed, using fallback:", error);
    return FALLBACK_PROFILE;
  }
}

export const FALLBACK_PROFILE: ProfileResponse = {
  name: "Nilsey Diaz",
  greeting: "Hello, I'm",
  headline: "Software Engineer & Team Lead",
  bio: "I'm a Software Engineer and Team Lead who has been building web and mobile products end to end since 2019, from React, Next.js, and React Native front ends to Node.js and NestJS APIs and AWS infrastructure. I lead Agile teams, work directly with international clients, and take products from design through deployment.",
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
    alt: "Illustration of a person meditating, surrounded by work icons",
  },
  email: "nilsey.diaz.business@gmail.com",
  openToWork: true,
  location: "Makati City, Metro Manila, Philippines",
  aboutParagraphs: [
    "I've been building web and mobile products since 2019, from the interface people use to the APIs and cloud services behind it. I currently lead a front-end team at GSS Lab, and before that I was a Full Stack Tech Lead at Klaudsol.",
    "I care about shipping reliable software and helping the people around me do their best work, whether that's mentoring a developer, planning a sprint, or clarifying requirements directly with a client.",
  ],
};
