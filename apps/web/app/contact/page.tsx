import Contact from "@/components/contact";
import { getProfile } from "@/service/profile";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nilsey Diaz | Contact Page",
  description:
    "Get in touch with Nilsey Diaz about front-end and senior software engineering roles or freelance projects.",
};

export default async function Page() {
  const profile = await getProfile();
  return <Contact profile={profile} />;
}
