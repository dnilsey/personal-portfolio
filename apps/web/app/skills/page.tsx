import Skills from "@/components/skills";
import { groupSkills } from "@/components/skills/groupSkills";
import { getProjects } from "@/service/projects";
import { getSkillAreas } from "@/service/skill-areas";
import { getSkills } from "@/service/skills";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nilsey Diaz | Skills Page",
  description:
    "Front-end and senior software engineering skills: React, Next.js, TypeScript, React Native, Node.js, AWS, and team leadership.",
};

export default async function Page() {
  const [areas, skills, projects] = await Promise.all([
    getSkillAreas(),
    getSkills(),
    getProjects(),
  ]);
  return <Skills areas={groupSkills(areas, skills)} projects={projects} />;
}
