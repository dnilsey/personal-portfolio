import About from "@/components/about";
import { PLACEHOLDER_ABOUT_IMAGE } from "@/components/about/data";
import { getStats } from "@/service/stats";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nilsey Diaz | About Page",
  description:
    "About Nilsey Diaz, a Software Engineer and Team Lead with 7+ years of experience building web and mobile products.",
};

export default async function Page() {
  const stats = await getStats();
  // TODO: replace with the image fetched from the API.
  return <About image={PLACEHOLDER_ABOUT_IMAGE} stats={stats} />;
}
