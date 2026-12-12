import { ExternalLink } from "lucide-react";
import { Github } from "@/components/icons";
import type { Project } from "@/lib/projects";

export function RelatedProjectCallout({ project }: { project: Project }) {
  return (
    <aside
      aria-label="Related project"
      className="mb-8 rounded-lg border border-border bg-muted/40 p-4 sm:p-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Related project
            </span>
            {project.highlight && (
              <span className="inline-flex items-center rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
                {project.highlight}
              </span>
            )}
          </div>
          <p className="text-base font-bold text-foreground">{project.title}</p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap sm:flex-col items-stretch sm:items-end gap-2 shrink-0">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-md bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors whitespace-nowrap"
          >
            <span>{project.ctaLabel}</span>
            <ExternalLink size={14} />
          </a>

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground hover:bg-secondary transition-colors whitespace-nowrap"
            >
              <Github size={14} />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
    </aside>
  );
}
