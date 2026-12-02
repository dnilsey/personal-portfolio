import type { ImageResponse, StatsResponse } from "@portfolio/types";

// Placeholder until the about image comes from the API; app/about/page.tsx passes this to
// <About image={...} />.
export const PLACEHOLDER_ABOUT_IMAGE: ImageResponse = {
  src: "/images/about-page-image.jpg",
  alt: "Illustration of Nilsey Diaz",
};

// Each stat comes from the API; `fallback` is shown while the API has no data
// for it (the experiences or projects table is still empty).
export const STATS: {
  key: keyof StatsResponse;
  label: string;
  fallback: number;
  suffix?: string;
}[] = [
  {
    key: "yearsBuildingSoftware",
    label: "Years building software",
    fallback: 7,
    suffix: "+",
  },
  { key: "teamLeadRoles", label: "Team lead roles", fallback: 2 },
  { key: "productionAppsShipped", label: "Production apps shipped", fallback: 7 },
];

export const FOCUS_AREAS = [
  {
    title: "Build",
    description:
      "Web and mobile apps from architecture through deployment, with a focus on performance and responsive, cross-device UI.",
    tools: ["Next.js", "React", "TypeScript", "React Native", "Tailwind CSS"],
  },
  {
    title: "Integrate",
    description:
      "Secure APIs for authentication, payments, and email, working closely with backend engineers on end-to-end features.",
    tools: ["Node.js", "REST APIs", "AWS", "MySQL", "CI/CD"],
  },
  {
    title: "Lead",
    description:
      "Running Agile teams, planning sprints, mentoring developers through code reviews, and working directly with international clients.",
    tools: [
      "Agile / Scrum",
      "Code reviews",
      "Mentoring",
      "Client communication",
    ],
  },
];

export const DETAILS = [
  {
    label: "Education",
    value: "BS Computer Science",
    note: "De La Salle University – Dasmariñas",
  },
  {
    label: "Languages",
    value: "English, Filipino",
    note: "Professional · Native",
  },
  {
    label: "Based in",
    value: "Tagaytay City",
    note: "Cavite, Philippines",
  },
];
