"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  projects,
  projectCategories,
  repoUrl,
  type Project,
  type ProjectCategory,
} from "@/lib/projects";
import { cn } from "@/lib/cn";

type Filter = "all" | ProjectCategory;

const filters: Filter[] = ["all", ...projectCategories];

export function ProjectsGrid() {
  const t = useTranslations("projects");
  const [filter, setFilter] = useState<Filter>("all");

  const shown = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div>
      <div role="group" aria-label={t("filterLabel")} className="flex flex-wrap gap-x-7">
        {filters.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={value === filter}
            onClick={() => setFilter(value)}
            className={cn("filter", value === filter && "is-active")}
          >
            {t(`filters.${value}`)}
          </button>
        ))}
      </div>

      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        {shown.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const t = useTranslations("projects");

  return (
    <article
      className={cn(
        "border-border relative flex h-full flex-col border p-6",
        project.repo && "hover:border-accent",
      )}
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-xl font-semibold wrap-anywhere">
          <ProjectLink project={project} />
        </h3>
        <CodeLabel project={project} />
      </div>
      <p className="mt-3 max-w-[60ch]">{t(`items.${project.slug}.description`)}</p>
      <p className="text-muted mt-auto pt-4 text-sm">{project.tags.join(", ")}</p>
    </article>
  );
}

function ProjectLink({ project }: { project: Project }) {
  const url = repoUrl(project);
  if (!url) return project.name;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-accent after:absolute after:inset-0"
    >
      {project.name}
    </a>
  );
}

function CodeLabel({ project }: { project: Project }) {
  const t = useTranslations("projects");
  const isPublic = Boolean(project.repo);

  return (
    <p className={cn("shrink-0 text-sm", isPublic ? "text-accent font-semibold" : "text-muted")}>
      {isPublic ? (
        <>
          {t("viewCode")} <span aria-hidden="true">↗</span>
        </>
      ) : (
        t("private")
      )}
    </p>
  );
}
