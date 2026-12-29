import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Github, Linkedin } from "@/components/icons";

export const metadata: Metadata = {
  title: "About George Sung | AI/ML Engineer",
  description:
    "About Jou-ching (George) Sung: Founding AI/ML Engineer & Tech Lead specializing in LLM post-training and reinforcement learning. Ex-Amazon, BMW, and AMD.",
  alternates: {
    canonical: "/about/",
  },
  openGraph: {
    title: "About George Sung | AI/ML Engineer",
    description:
      "About Jou-ching (George) Sung: Founding AI/ML Engineer & Tech Lead specializing in LLM post-training and reinforcement learning. Ex-Amazon, BMW, and AMD.",
    url: "/about/",
    siteName: "George Sung",
    locale: "en_US",
    type: "profile",
    images: [
      {
        url: "/assets/img/profile_photo.png",
        alt: "George Sung",
      },
    ],
  },
};

const profileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: "https://www.georgesung.com/about/",
  mainEntity: {
    "@type": "Person",
    "@id": "https://www.georgesung.com/#person",
    name: "George Sung",
    alternateName: "Jou-ching Sung",
    url: "https://www.georgesung.com/",
    image: "https://www.georgesung.com/assets/img/profile_photo.png",
    jobTitle: "Founding AI/ML Engineer & Tech Lead",
    worksFor: {
      "@type": "Organization",
      name: "GAZAI",
    },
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
    description:
      "Founding AI/ML Engineer & Tech Lead specializing in LLM post-training and reinforcement learning. Previously at Amazon, BMW, and AMD.",
    sameAs: [
      "https://www.linkedin.com/in/georgesung/",
      "https://github.com/georgesung",
      "https://huggingface.co/georgesung",
    ],
  },
};

export default function AboutPage() {
  return (
    <div className="container max-w-4xl mx-auto px-4 py-12 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
        {/* Profile Image & Quick Links Column */}
        <div className="md:col-span-1 flex flex-col items-center text-center">
          <div className="relative group mb-6">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary to-muted opacity-50 blur transition-all duration-300 group-hover:opacity-75" />
            <img
              src="/assets/img/profile_photo.png"
              alt="George Sung"
              className="relative w-48 h-48 rounded-full object-cover border-4 border-background shadow-lg"
            />
          </div>

          <h1 className="text-2xl font-bold text-foreground mb-1">George Sung</h1>
          <p className="text-sm text-muted-foreground mb-6">AI, AI, and more AI... (mostly)</p>

          <div className="flex flex-col gap-2 w-full max-w-[200px]">
            <a
              href="https://www.linkedin.com/in/georgesung/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-2 bg-secondary text-secondary-foreground rounded-md text-sm font-medium hover:bg-secondary/80 transition-colors"
            >
              <span className="flex items-center gap-2">
                <Linkedin size={16} /> LinkedIn
              </span>
              <ExternalLink size={14} className="opacity-60" />
            </a>

            <a
              href="https://github.com/georgesung"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-2 bg-secondary text-secondary-foreground rounded-md text-sm font-medium hover:bg-secondary/80 transition-colors"
            >
              <span className="flex items-center gap-2">
                <Github size={16} /> GitHub
              </span>
              <ExternalLink size={14} className="opacity-60" />
            </a>

            <a
              href="https://huggingface.co/georgesung"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-2 bg-secondary text-secondary-foreground rounded-md text-sm font-medium hover:bg-secondary/80 transition-colors"
            >
              <span className="flex items-center gap-2">
                <span className="text-[16px] leading-none select-none" aria-hidden="true">🤗</span> Hugging Face
              </span>
              <ExternalLink size={14} className="opacity-60" />
            </a>
          </div>
        </div>

        {/* Biography Column */}
        <div className="md:col-span-2 space-y-6">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground mb-4">About Me</h2>
            <div className="h-1 w-20 bg-primary rounded" />
          </div>

          <div className="prose max-w-none text-muted-foreground space-y-4 text-base md:text-lg leading-relaxed">
            <p>
              Hi! My name is <strong className="text-foreground">Jou-ching (George) Sung</strong>. I love learning and tinkering with all things AI -- from AI model training and serving, to AI agents, to AI chips.
            </p>
            <p>
              Professionally, I focus on LLM post-training and reinforcement learning. My background also spans LLM serving, AI agents, large-scale deep learning recommender systems, reinforcement learning for autonomous driving, and semiconductor chip design. Lots of different things, and certainly very fun! And maybe, useful ;)
            </p>
          </div>

          {/* Professional Experience Timeline */}
          <div className="space-y-6 pt-2">
            <div className="relative pl-6 border-l-2 border-border">
              <div className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary" />
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                <h4 className="text-lg font-bold text-foreground">GAZAI (AI character entertainment startup)</h4>
                <span className="text-sm font-semibold text-primary">2025 – Present</span>
              </div>
              <p className="text-sm font-medium text-foreground mb-1">Founding AI/ML Engineer &amp; Tech Lead</p>
              <p className="text-base text-muted-foreground">
                First AI hire building GAZAI&apos;s AI stack from 0→1 for multimodal AI companions. Shipped custom post-trained LLMs into live production using SFT, multi-turn RL (GRPO, RLAIF, RLVR), and on-policy distillation (OPD), alongside self-hosted LLM serving and internal AI agents.
              </p>
            </div>

            <div className="relative pl-6 border-l-2 border-border">
              <div className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-muted-foreground/30" />
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                <h4 className="text-lg font-bold text-foreground">Amazon</h4>
                <span className="text-sm font-semibold text-muted-foreground">2020 – 2024</span>
              </div>
              <p className="text-sm font-medium text-foreground mb-1">Machine Learning Engineer</p>
              <p className="text-base text-muted-foreground">
                Productionized large-scale deep learning recommender systems and built automated ML retraining &amp; serving pipelines at Amazon Music, serving 50–100M customers.
              </p>
            </div>

            <div className="relative pl-6 border-l-2 border-border">
              <div className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-muted-foreground/30" />
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                <h4 className="text-lg font-bold text-foreground">BMW</h4>
                <span className="text-sm font-semibold text-muted-foreground">2017 – 2020</span>
              </div>
              <p className="text-sm font-medium text-foreground mb-1">Machine Learning Engineer</p>
              <p className="text-base text-muted-foreground">
                Built BMW&apos;s first RL highway lane-change policy and developed deep learning path-planning models deployed in prototype vehicles (published at{" "}
                <a
                  href="https://ieeexplore.ieee.org/abstract/document/8917371"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >IEEE ITSC 2019</a>).
              </p>
            </div>

            <div className="relative pl-6 border-l-2 border-border">
              <div className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-muted-foreground/30" />
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                <h4 className="text-lg font-bold text-foreground">Career transition</h4>
                <span className="text-sm font-semibold text-muted-foreground">2016 – 2017</span>
              </div>
              <p className="text-sm font-medium text-foreground mb-1">Sabbatical</p>
              <p className="text-base text-muted-foreground">
                Pivoted from chip design into AI, then wrote about it:{" "}
                <Link href="/career/becoming-mle/" className="text-primary hover:underline">
                  Becoming a Self-Driving Car &amp; Machine Learning Engineer
                </Link>
              </p>
            </div>

            <div className="relative pl-6 border-l-2 border-border">
              <div className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-muted-foreground/30" />
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                <h4 className="text-lg font-bold text-foreground">AMD</h4>
                <span className="text-sm font-semibold text-muted-foreground">2009 – 2016</span>
              </div>
              <p className="text-sm font-medium text-foreground mb-1">Chip Design Engineer</p>
              <p className="text-base text-muted-foreground">
                Chip design, 28nm SRAM test-chip tape-outs, Verilog modeling for Steamroller CPUs, and SoC verification for PlayStation 4 and Xbox One processors.
              </p>
            </div>
          </div>

          {/* Education */}
          <div className="border-t pt-6 border-border">
            <h3 className="text-lg font-bold text-foreground mb-2">Education</h3>
            <p className="text-base text-muted-foreground">
              <strong className="text-foreground">University of Michigan – Ann Arbor</strong> — M.S. Electrical Engineering, B.S. Computer Engineering
            </p>
          </div>

          <div className="border-t pt-6 border-border">
            <h3 className="text-lg font-bold text-foreground mb-3">More stuff</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Check out my <a href="https://www.linkedin.com/in/georgesung/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">LinkedIn</a>, <a href="https://github.com/georgesung" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">GitHub</a>, and/or <a href="https://huggingface.co/georgesung" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Hugging Face</a>.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
              >
                ← Back to home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
