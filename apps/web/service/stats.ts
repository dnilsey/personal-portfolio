import type { StatsResponse } from "@portfolio/types";
import { apiFetch } from "@/lib/interceptor";

const NO_STATS: StatsResponse = {
  yearsBuildingSoftware: null,
  teamLeadRoles: null,
  productionAppsShipped: null,
};

// Null stats mean the API has no data for them yet; the about page shows its
// fallback numbers instead.
export async function getStats(): Promise<StatsResponse> {
  try {
    return await apiFetch<StatsResponse>("/stats", {
      next: { revalidate: 60, tags: ["stats"] },
    });
  } catch (error) {
    console.error("[getStats] API failed, using fallback:", error);
    return NO_STATS;
  }
}
