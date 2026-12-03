import type { ProjectCategory } from "@portfolio/types";

// Labels for the API's categories, in filter order.
export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  WEB: "Web",
  MOBILE: "Mobile",
  FULL_STACK: "Full stack",
  PERSONAL: "Personal",
};

export const CATEGORIES = Object.keys(CATEGORY_LABELS) as ProjectCategory[];
