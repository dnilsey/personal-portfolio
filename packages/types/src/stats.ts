// Calculated from the experiences and projects tables. A stat is null while
// its table is empty, so the web app can show a fallback instead of 0.
export interface StatsResponse {
  yearsBuildingSoftware: number | null;
  teamLeadRoles: number | null;
  productionAppsShipped: number | null;
}
