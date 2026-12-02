import Skills from "@/components/skills";
import { getProjects } from "@/service/projects";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nilsey Diaz | Skills Page",
  description:
    "Front-end and senior software engineering skills: React, Next.js, TypeScript, React Native, Node.js, AWS, and team leadership.",
};

export default async function Page() {
  const projects = await getProjects();
  return <Skills projects={projects} />;
}
