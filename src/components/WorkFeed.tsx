"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, ExternalLink, Tag } from "lucide-react";
import { Github } from "@/components/icons";
import type { Project } from "@/lib/projects";

export interface FeedItem {
  id: string;
  kind: "article" | "article-project" | "project";
  title: string;
  date?: string;
  status?: string;
  displayCategory: string;
  excerpt: string;
  postHref?: string;
  project?: Project;
}

type Filter = "all" | "projects" | "articles";

function formatDate(date: string): string {
  return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function WorkFeed({ items }: { items: FeedItem[] }) {
  const [filter, setFilter] = useState<Filter>("all");

  const projectCount = items.filter((item) => item.kind !== "article").length;
  const articleCount = items.filter((item) => item.kind !== "project").length;

  const visibleItems = items.filter((item) => {
    if (filter === "projects") return item.kind !== "article";
    if (filter === "articles") return item.kind !== "project";
    return true;
  });

  const tabs: { key: Filter; label: string; count: number }[] = [
    { key: "all", label: "All", count: items.length },
    { key: "projects", label: "Projects", count: projectCount },
    { key: "articles", label: "Articles", count: articleCount },
  ];

  return (
    <section id="work">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b pb-4 mb-8 border-border">
        <h2 className="text-2xl font-bold tracking-tight text-foreground">
          Writing &amp; Projects
        </h2>

        <div
          className="inline-flex items-center gap-1 self-start sm:self-auto rounded-lg bg-muted p-1"
          role="group"
          aria-label="Filter writing and projects"
        >
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-background text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-xs ${
                    active ? "text-muted-foreground" : "text-muted-foreground/75"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {visibleItems.length === 0 ? (
        <div className="text-center py-12 border rounded-lg border-dashed border-border bg-muted/30">
          <p className="text-muted-foreground">No items match this filter yet.</p>
        </div>
      ) : (
        <div className="space-y-12">
          {visibleItems.map((item) => {
            const isStandaloneProject = item.kind === "project";
            const isHybrid = item.kind === "article-project";
            const project = item.project;

            return (
              <article key={item.id} className="group flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                  {item.date ? (
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={14} />
                      <time dateTime={item.date}>{formatDate(item.date)}</time>
                    </span>
                  ) : item.status ? (
                    <span className="inline-flex items-center gap-1">
                      <Clock size={14} />
                      <span>{item.status}</span>
                    </span>
                  ) : null}

                  {(item.date || item.status) && <span>•</span>}

                  <span className="inline-flex items-center gap-1">
                    <Tag size={14} />
                    <span className="font-medium">{item.displayCategory}</span>
                  </span>

                  <span>•</span>
                  <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                    {isStandaloneProject
                      ? "Project"
                      : isHybrid
                        ? "Article + Project"
                        : "Article"}
                  </span>
                </div>

                <h3 className="text-2xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                  {item.postHref ? (
                    <Link href={item.postHref} className="block">
                      {item.title}
                    </Link>
                  ) : project ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-baseline gap-2"
                    >
                      <span>{item.title}</span>
                      <ExternalLink
                        size={16}
                        className="shrink-0 text-muted-foreground group-hover:text-primary transition-colors"
                      />
                    </a>
                  ) : (
                    item.title
                  )}
                </h3>

                {item.excerpt && (
                  <p
                    className={`text-muted-foreground text-base leading-relaxed ${
                      isStandaloneProject ? "" : "line-clamp-3"
                    }`}
                  >
                    {item.excerpt}
                  </p>
                )}

                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-2">
                  {item.postHref && (
                    <Link
                      href={item.postHref}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                    >
                      Read article{" "}
                      <ArrowRight
                        size={14}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </Link>
                  )}

                  {project && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        isStandaloneProject
                          ? "inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                          : "inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary/60 px-2.5 py-1 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
                      }
                    >
                      <span>
                        {isStandaloneProject
                          ? project.ctaLabel
                          : project.highlight
                            ? `${project.title} · ${project.highlight}`
                            : project.title}
                      </span>
                      <ExternalLink size={13} className="opacity-70" />
                    </a>
                  )}

                  {project?.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Github size={14} />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
