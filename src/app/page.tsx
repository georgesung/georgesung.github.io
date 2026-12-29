import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { getProjectForPost, getStandaloneProjects } from "@/lib/projects";
import { WorkFeed, type FeedItem } from "@/components/WorkFeed";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "George Sung | AI/ML Engineer — LLM Post-Training & RL",
  description:
    "Personal website, writing, and projects of Jou-ching (George) Sung — AI/ML engineer specializing in LLM post-training and RL. Ex-Amazon, BMW, and AMD.",
  alternates: {
    canonical: "/",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.georgesung.com/#website",
      url: "https://www.georgesung.com/",
      name: "George Sung",
      description:
        "Personal website, writing, and projects of Jou-ching (George) Sung — AI/ML engineer specializing in LLM post-training and RL. Ex-Amazon, BMW, and AMD.",
      publisher: {
        "@id": "https://www.georgesung.com/#person",
      },
    },
    {
      "@type": "Person",
      "@id": "https://www.georgesung.com/#person",
      name: "George Sung",
      alternateName: "Jou-ching Sung",
      url: "https://www.georgesung.com/",
      image: "https://www.georgesung.com/assets/img/profile_photo.png",
      jobTitle: "Founding AI/ML Engineer & Tech Lead",
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "University of Michigan",
      },
      knowsAbout: [
        "LLM Post-Training",
        "Reinforcement Learning",
        "RLAIF",
        "RLVR",
        "GRPO",
        "On-Policy Distillation",
        "LLM Serving",
        "AI Agents",
        "Recommender Systems",
        "Autonomous Driving",
        "Semiconductor Design",
      ],
      sameAs: [
        "https://www.linkedin.com/in/georgesung/",
        "https://github.com/georgesung",
        "https://huggingface.co/georgesung",
      ],
    },
  ],
};

export default function Home() {
  const posts = getAllPosts();
  const standaloneProjects = getStandaloneProjects();

  const postItems: FeedItem[] = posts.map((post) => {
    const project = getProjectForPost(post.category, post.slug);
    return {
      id: `${post.category}-${post.slug}`,
      kind: project ? "article-project" : "article",
      title: post.title,
      date: post.date,
      displayCategory: post.displayCategory,
      excerpt: post.excerpt,
      postHref: `/${post.category}/${post.slug}/`,
      project,
    };
  });

  const projectItems: FeedItem[] = standaloneProjects.map((project) => ({
    id: `project-${project.id}`,
    kind: "project",
    title: project.title,
    date: project.date,
    status: project.status,
    displayCategory: project.displayCategory,
    excerpt: project.description,
    project,
  }));

  // Keep ongoing (undated) projects at the top, followed by dated items newest-first.
  const feedItems = [...projectItems, ...postItems].sort((a, b) => {
    const aKey = a.date ?? "9999-99-99";
    const bKey = b.date ?? "9999-99-99";
    if (aKey === bKey) return 0;
    return aKey < bKey ? 1 : -1;
  });

  return (
    <div className="container max-w-4xl mx-auto px-4 py-12 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      {/* Hero Section */}
      <section className="mb-16 md:mb-24">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-4">
            Hi, I&apos;m George Sung.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-3">
            AI/ML engineer specializing in LLM post-training and reinforcement learning.
            Currently Founding AI/ML Engineer &amp; Tech Lead at an AI character entertainment startup. Previously at Amazon, BMW, and AMD.
          </p>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
            All views and opinions expressed here are my own :)
          </p>
          <div className="flex gap-4">
            <Link
              href="/about/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-colors"
            >
              More about me <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Hybrid Writing & Projects Feed */}
      <WorkFeed items={feedItems} />
    </div>
  );
}
