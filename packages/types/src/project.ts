import type { ImageResponse } from "./image";

export type ProjectCategory = "WEB" | "MOBILE" | "FULL_STACK" | "PERSONAL";

export interface ProjectResponse {
  id: number;
  slug: string;
  title: string;
  summary: string;
  categories: ProjectCategory[];
  year: number;
  role: string;
  tech: string[];
  liveUrl: string | null;
  featured: boolean;
  image: ImageResponse | null;
}

export interface CreateProjectRequest {
  slug: string;
  title: string;
  summary: string;
  categories: ProjectCategory[];
  year: number;
  role: string;
  tech: string[];
  liveUrl?: string | null;
  featured?: boolean;
  published?: boolean;
  sortOrder?: number;
  imageId?: number | null;
}

export type UpdateProjectRequest = Partial<CreateProjectRequest>;
