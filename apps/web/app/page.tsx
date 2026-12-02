import LandingPage from "@/components/landing-page";
import { getProfile } from "@/service/profile";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nilsey Diaz | Software Engineer & Team Lead",
  description:
    "Nilsey Diaz is a Software Engineer and Team Lead with 7+ years of experience building web and mobile products end to end with Next.js, React, React Native, Node.js, and AWS.",
};

export default async function Page() {
  const profile = await getProfile();
  return <LandingPage profile={profile} />;
}
