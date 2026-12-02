import type { ExperienceResponse } from "@portfolio/types";

// "2023 ~ Present", "2021 ~ 2023", or just "2019" when both years are the same.
// Dates are "YYYY-MM-DD".
export function getPeriod({
  startDate,
  endDate,
}: Pick<ExperienceResponse, "startDate" | "endDate">): string {
  const startYear = startDate.slice(0, 4);
  const endYear = endDate ? endDate.slice(0, 4) : "Present";
  return startYear === endYear ? startYear : `${startYear} ~ ${endYear}`;
}
