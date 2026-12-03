import type { LanguageResponse } from "@portfolio/types";
import { apiFetch } from "@/lib/interceptor";

export async function getLanguages(): Promise<LanguageResponse[]> {
  try {
    return await apiFetch<LanguageResponse[]>("/languages", {
      next: { revalidate: 60, tags: ["languages"] },
    });
  } catch (error) {
    console.error("[getLanguages] API failed, using fallback:", error);
    return FALLBACK_LANGUAGES;
  }
}

export const FALLBACK_LANGUAGES: LanguageResponse[] = [
  { id: 1, name: "English", proficiency: "PROFESSIONAL", sortOrder: 0 },
  { id: 2, name: "Filipino", proficiency: "NATIVE", sortOrder: 1 },
];
