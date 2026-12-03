import type { SkillAreaResponse, SkillResponse } from "@portfolio/types";

export type SkillGroup = SkillAreaResponse & { skills: SkillResponse[] };

// Puts each skill under its area, keeping the API's order. Areas without
// skills are left out, so every group has a skill to select.
export function groupSkills(
  areas: SkillAreaResponse[],
  skills: SkillResponse[],
): SkillGroup[] {
  return areas
    .map((area) => ({
      ...area,
      skills: skills.filter((skill) => skill.areaId === area.id),
    }))
    .filter((area) => area.skills.length > 0);
}
