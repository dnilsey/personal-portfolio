import type { ExperienceResponse } from "@portfolio/types";
import { apiFetch } from "@/lib/interceptor";

export async function getExperiences(): Promise<ExperienceResponse[]> {
  try {
    return await apiFetch<ExperienceResponse[]>("/experiences", {
      next: { revalidate: 60, tags: ["experiences"] },
    });
  } catch (error) {
    console.error("[getExperiences] API failed, using fallback:", error);
    return FALLBACK_EXPERIENCES;
  }
}

export const FALLBACK_EXPERIENCES: ExperienceResponse[] = [
  {
    id: 4,
    title: "Senior Frontend Developer – Team Lead",
    company: "GSS Lab Inc.",
    description:
      "Lead development of web and mobile applications using Next.js, React, React Native, TypeScript, Redux, Zustand, and Tailwind CSS. Design and integrate APIs for authentication, payments, email services, and third-party systems, working with backend engineers on scalable end-to-end features. Improve performance through code optimization, lazy loading, and image optimization, and run cross-browser, cross-device, and responsive testing. Partner with QA to triage defects and prioritize fixes. Lead Agile ceremonies, plan and assign work, track milestones, coordinate directly with Japanese clients on requirements and UI/UX, and mentor frontend developers through code reviews and technical guidance.",
    startDate: "2023-11-01",
    endDate: null,
    isLeadership: true,
  },
  {
    id: 3,
    title: "Fullstack Developer – Tech Lead",
    company: "Klaudsol Philippines Inc.",
    description:
      "Led development as tech lead, mentoring developers and reviewing their code while maintaining version-control practices and codebase integrity. Designed and developed scalable web applications using Next.js, React, TypeScript, Tailwind CSS, Chakra UI, HTML, CSS, Node.js, and NestJS, on AWS services including Amplify, Lambda, RDS, Aurora Serverless, S3, CloudWatch, SES, and Route 53. Performed unit, integration, and end-to-end testing and ensured cross-browser and cross-device compatibility. Monitored application performance and security vulnerabilities. Coordinated with clients to gather requirements, define project scope, and support technical discussions and demos, and facilitated daily stand-ups and sprint planning.",
    startDate: "2021-01-01",
    endDate: "2023-11-01",
    isLeadership: true,
  },
  {
    id: 2,
    title: "Application Developer",
    company: "Telus International Philippines",
    description:
      "Modernized an existing codebase and built tools to improve service procedures using PHP, React, TypeScript, JavaScript, jQuery, HTML, CSS, ColdFusion, MySQL, and Google Cloud Platform. Maintained, managed, and deployed complex software systems, and investigated and resolved production issues reported by monitoring tools and customers.",
    startDate: "2019-08-01",
    endDate: "2021-01-01",
    isLeadership: false,
  },
  {
    id: 1,
    title: "Intern",
    company: "FirstTree Ventures",
    description:
      "Collaborated with the team to develop a cryptocurrency wallet using blockchain technology, Java, Maven, and Web3j.",
    startDate: "2019-06-01",
    endDate: "2019-06-30",
    isLeadership: false,
  },
];
