import type { EducationResponse } from "@portfolio/types";
import { apiFetch } from "@/lib/interceptor";

export async function getEducation(): Promise<EducationResponse[]> {
  try {
    return await apiFetch<EducationResponse[]>("/education", {
      next: { revalidate: 60, tags: ["education"] },
    });
  } catch (error) {
    console.error("[getEducation] API failed, using fallback:", error);
    return FALLBACK_EDUCATION;
  }
}

export const FALLBACK_EDUCATION: EducationResponse[] = [
  {
    id: 1,
    degree: "BS Computer Science",
    school: "De La Salle University – Dasmariñas",
    startYear: 2015,
    endYear: 2019,
    sortOrder: 0,
  },
];
