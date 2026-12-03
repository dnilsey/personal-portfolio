import About from "@/components/about";
import { getEducation } from "@/service/education";
import { getFocusAreas } from "@/service/focus-areas";
import { getLanguages } from "@/service/languages";
import { getProfile } from "@/service/profile";
import { getStats } from "@/service/stats";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const { yearsBuildingSoftware } = await getStats();

  return {
    title: "About | Nilsey Diaz",
    description: `About Nilsey Diaz, a Software Engineer and Team Lead with ${yearsBuildingSoftware ?? 7}+ years of experience building web and mobile products.`,
  };
}

export default async function Page() {
  const [
    profile,
    focusAreas,
    education,
    languages,
    stats,
  ] = await Promise.all([
    getProfile(),
    getFocusAreas(),
    getEducation(),
    getLanguages(),
    getStats(),
  ]);
  return (
    <About
      profile={profile}
      focusAreas={focusAreas}
      education={education}
      languages={languages}
      stats={stats}
    />
  );
}
