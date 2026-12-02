import type { ProjectResponse } from "@portfolio/types";
import { ProjectThumbnail } from "./ProjectThumbnail";
import { TechTags } from "./TechTags";
import { LiveLink } from "./LiveLink";
import { CATEGORY_LABELS } from "./categories";

export const ProjectCard = ({ project }: { project: ProjectResponse }) => (
  <li className="h-full">
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-200 hover:border-primary">
      <ProjectThumbnail
        project={project}
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
        className="aspect-video"
      />
      <div className="flex flex-1 flex-col p-6">
        <div className="text-sm text-muted-foreground">
          {[
            ...project.categories.map((category) => CATEGORY_LABELS[category]),
            project.year,
          ].join(" · ")}
        </div>
        <h3 className="mt-2 text-xl font-semibold">{project.title}</h3>
        <p className="mt-1 font-medium text-foreground">{project.role}</p>
        <div className="mt-2 flex-1">
          <p className="leading-relaxed text-muted-foreground">
            {project.summary}
          </p>
        </div>
        <div className="mt-5">
          <TechTags tech={project.tech} />
        </div>
        {project.liveUrl && (
          <div className="mt-5">
            <LiveLink project={project} />
          </div>
        )}
      </div>
    </article>
  </li>
);
