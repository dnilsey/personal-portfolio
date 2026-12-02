import type { FocusAreaResponse } from "@portfolio/types";
import { apiFetch } from "@/lib/interceptor";

export async function getFocusAreas(): Promise<FocusAreaResponse[]> {
  try {
    return await apiFetch<FocusAreaResponse[]>("/focus-areas", {
      next: { revalidate: 60, tags: ["focus-areas"] },
    });
  } catch (error) {
    console.error("[getFocusAreas] API failed, using fallback:", error);
    return FALLBACK_FOCUS_AREAS;
  }
}

export const FALLBACK_FOCUS_AREAS: FocusAreaResponse[] = [
  {
    id: 1,
    title: "Build",
    description:
      "Web and mobile apps with a focus on performance, responsive, cross-device UI, and unit, integration, and end-to-end testing.",
    sortOrder: 0,
    skills: [
      { name: "Next.js", slug: "nextjs" },
      { name: "React", slug: "react" },
      { name: "TypeScript", slug: "typescript" },
      { name: "React Native", slug: "react-native" },
      { name: "Tailwind CSS", slug: "tailwind" },
      { name: "Testing", slug: "testing" },
    ],
  },
  {
    id: 2,
    title: "Integrate",
    description:
      "APIs for authentication, payments, and email, working closely with backend engineers on end-to-end features.",
    sortOrder: 1,
    skills: [
      { name: "Node.js", slug: "nodejs" },
      { name: "NestJS", slug: "nestjs" },
      { name: "REST APIs", slug: "rest-apis" },
      { name: "AWS", slug: "aws" },
      { name: "Google Cloud", slug: "google-cloud" },
      { name: "MySQL", slug: "mysql" },
      { name: "CI/CD", slug: "ci-cd" },
    ],
  },
  {
    id: 3,
    title: "Lead",
    description:
      "Running Agile teams, planning sprints, mentoring developers through code reviews, and working directly with international clients.",
    sortOrder: 2,
    skills: [
      { name: "Agile and Scrum", slug: "agile" },
      { name: "Code reviews and mentoring", slug: "mentoring" },
      { name: "Client communication", slug: "client-communication" },
    ],
  },
];
