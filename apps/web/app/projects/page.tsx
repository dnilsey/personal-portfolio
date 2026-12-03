import Projects from "@/components/projects";
import { getProjects } from "@/service/projects";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | Nilsey Diaz",
  description:
    "Web and mobile products Nilsey Diaz has built, from reservation platforms and marketplaces to online stores and event sites.",
};

export default async function Page() {
  const projects = await getProjects();
  return <Projects items={projects} />;
}
