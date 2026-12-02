import type { SkillAreaResponse } from "@portfolio/types";
import { apiFetch } from "@/lib/interceptor";

export async function getSkillAreas(): Promise<SkillAreaResponse[]> {
  try {
    return await apiFetch<SkillAreaResponse[]>("/skill-areas", {
      next: { revalidate: 60, tags: ["skill-areas"] },
    });
  } catch (error) {
    console.error("[getSkillAreas] API failed, using fallback:", error);
    return FALLBACK_SKILL_AREAS;
  }
}

export const FALLBACK_SKILL_AREAS: SkillAreaResponse[] = [
  {
    id: 1,
    slug: "front-end",
    label: "Front end",
    description: "My main focus: fast, accessible interfaces that hold up on every screen size.",
    isPrimary: true,
    sortOrder: 0,
  },
  {
    id: 2,
    slug: "mobile",
    label: "Mobile",
    description: "Cross-platform apps that share logic and patterns with the web.",
    isPrimary: false,
    sortOrder: 1,
  },
  {
    id: 3,
    slug: "back-end",
    label: "Back end and cloud",
    description: "Enough depth to own features end to end and work closely with back-end engineers.",
    isPrimary: false,
    sortOrder: 2,
  },
  {
    id: 4,
    slug: "leadership",
    label: "Leadership",
    description: "What I bring as a team lead beyond writing code.",
    isPrimary: false,
    sortOrder: 3,
  },
];
