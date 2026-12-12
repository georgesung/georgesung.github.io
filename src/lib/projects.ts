import projectsData from "../../content/projects.json";

export interface Project {
  id: string;
  title: string;
  /** Short action label used on the article callout CTA (e.g. "Launch Simulator") */
  ctaLabel: string;
  /** Concise description for standalone feed cards and article callouts */
  description: string;
  /** Live project URL */
  url: string;
  /** Optional GitHub repository URL */
  repoUrl?: string;
  /** Category displayed on standalone project cards */
  displayCategory: string;
  /** ISO date (YYYY-MM-DD) for dated standalone projects */
  date?: string;
  /** Status label for living/ongoing standalone projects (e.g. "Ongoing") */
  status?: string;
  /** Optional short factual note (e.g. "2.8M+ Ollama downloads") */
  highlight?: string;
  /**
   * Optional companion blog post in "<category>/<slug>" form.
   * Paired projects attach to their article card in the homepage feed and
   * render a "Related project" callout at the top of the article page.
   */
  postRef?: string;
}

export const PROJECTS: Project[] = projectsData;

export function getAllProjects(): Project[] {
  return PROJECTS;
}

export function getStandaloneProjects(): Project[] {
  return PROJECTS.filter((project) => !project.postRef);
}

export function getProjectForPost(
  category: string,
  slug: string,
): Project | undefined {
  const ref = `${category.toLowerCase()}/${slug}`;
  return PROJECTS.find((project) => project.postRef === ref);
}
