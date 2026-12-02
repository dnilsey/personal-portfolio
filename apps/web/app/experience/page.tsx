import Experience from "@/components/experience";
import { getExperiences } from "@/service/experiences";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience | Nilsey Diaz",
  description:
    "Where Nilsey Diaz has worked: front-end team lead, full stack tech lead, and application developer roles on web and mobile products.",
};

export default async function Page() {
  const experiences = await getExperiences();
  return <Experience items={experiences} />;
}
