import About from "@/components/about";
import { getProfile } from "@/service/profile";
import { getStats } from "@/service/stats";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nilsey Diaz | About Page",
  description:
    "About Nilsey Diaz, a Software Engineer and Team Lead with 7+ years of experience building web and mobile products.",
};

export default async function Page() {
  const [
    profile,
    // focusAreas,
    // education,
    // languages,
    stats,
  ] = await Promise.all([
    getProfile(),
    // getFocusAreas(),
    // getEducation(),
    // getLanguages(),
    getStats(),
  ]);
  return <About profile={profile} stats={stats} />;
}
