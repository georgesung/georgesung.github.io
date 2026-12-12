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

export const PROJECTS: Project[] = [
  {
    id: "tpu-notes",
    title: "TPU Notes: Hands-on Google TPU programming with JAX, XLA, and Pallas",
    ctaLabel: "Open TPU Notes",
    description:
      "A progressive series of self-contained Jupyter notebooks for learning Google TPU programming from first principles — starting with basic bf16 matmuls and custom Pallas FlashAttention-2 kernels on a free TPU v5e-1, and expanding into pretraining EpsilonLM (a 63.5M-parameter LLM built from scratch), running & fine-tuning open-weight Hugging Face models, and scaling across chips on TPU v6e.",
    url: "https://tpu-notes.georgesung.com/",
    displayCategory: "AI-hardware",
    date: "2026-12-12",
  },
  {
    id: "systolic-array-simulator",
    title: "Systolic Array Simulator",
    ctaLabel: "Launch Simulator",
    description:
      "Interactive cycle-accurate systolic array simulator written in Rust, compiled to WebAssembly, and wrapped in a Next.js web app.",
    url: "https://systolic-array-simulator.georgesung.com/",
    repoUrl: "https://github.com/georgesung/systolic-array-simulator",
    displayCategory: "AI-hardware",
    postRef: "ai-hardware/systolic-array-matmul",
  },
  {
    id: "tennis-match-simulator",
    title: "Tennis Match Simulator",
    ctaLabel: "Launch Simulator",
    description:
      "Client-side Monte Carlo tennis match simulator exploring point-win vs. match-win probabilities and scoring formats.",
    url: "https://tennis-match-simulator.georgesung.com/",
    repoUrl: "https://github.com/georgesung/tennis-match-simulator",
    displayCategory: "Tennis",
    postRef: "tennis/tennis-match-simulator",
  },
  {
    id: "llama2-uncensored",
    title: "Llama 2 Uncensored",
    ctaLabel: "View on Ollama",
    description:
      "Uncensored Llama 2 model in Ollama's official model library, trained with the QLoRA fine-tuning pipeline from this article.",
    url: "https://ollama.com/library/llama2-uncensored",
    repoUrl: "https://github.com/georgesung/llm_qlora",
    displayCategory: "AI",
    highlight: "2.8M+ Ollama downloads",
    postRef: "ai/qlora-ift",
  },
];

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
