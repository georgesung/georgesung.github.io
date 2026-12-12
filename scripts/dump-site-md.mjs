#!/usr/bin/env node

/*
 * Dumps the entire georgesung.com site (Homepage, About, Projects, and all Articles)
 * into a single self-contained Markdown file suitable for humans and LLMs.
 *
 * Usage:
 *   node scripts/dump-site-md.mjs [outputPath]
 *
 * Defaults to public/georgesung.md (gitignored locally, copied into out/georgesung.md
 * during `next build` and served at https://www.georgesung.com/georgesung.md).
 */

import fs from "fs";
import path from "path";
import matter from "gray-matter";

const SITE_URL = "https://www.georgesung.com";

function toAbsoluteUrl(href) {
  if (!href) return href;
  if (href.startsWith("/")) return `${SITE_URL}${href}`;
  return href;
}

function cleanText(text) {
  if (!text) return "";
  return text
    // Convert JSX <a> and <Link> elements to Markdown links before stripping tags
    .replace(/<(?:a|Link)\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/(?:a|Link)>/g, (_, href, label) => {
      const cleanedLabel = label.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
      return `[${cleanedLabel}](${toAbsoluteUrl(href)})`;
    })
    // Convert <strong> to Markdown bold
    .replace(/<strong[^>]*>([\s\S]*?)<\/strong>/g, (_, inner) => `**${inner.trim()}**`)
    // Strip JSX string spacing expressions like {" "}
    .replace(/\{\s*["']\s*["']\s*\}/g, " ")
    // Decode HTML/JSX entities
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    // Strip remaining HTML/JSX tags
    .replace(/<[^>]+>/g, "")
    // Collapse whitespace
    .replace(/\s+/g, " ")
    .trim();
}

function loadProjects() {
  const filePath = path.join(process.cwd(), "content/projects.json");
  if (!fs.existsSync(filePath)) return [];
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function loadPosts() {
  const postsDir = path.join(process.cwd(), "content/posts");
  if (!fs.existsSync(postsDir)) return [];

  const posts = fs
    .readdirSync(postsDir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const match = file.match(/^(\d{4}-\d{2}-\d{2})-(.+)\.md$/);
      const fileDate = match ? match[1] : "";
      const slug = match ? match[2] : file.replace(/\.md$/, "");

      const fullPath = path.join(postsDir, file);
      const raw = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(raw);

      const displayCategory = data.categories || data.category || "General";
      const category =
        typeof displayCategory === "string"
          ? displayCategory.toLowerCase()
          : "general";

      let date = fileDate;
      if (data.date) {
        const dateObj =
          typeof data.date === "string" ? new Date(data.date) : data.date;
        if (dateObj instanceof Date && !isNaN(dateObj.getTime())) {
          date = dateObj.toISOString().split("T")[0];
        } else if (typeof data.date === "string") {
          const dateMatch = data.date.match(/^\d{4}-\d{2}-\d{2}/);
          if (dateMatch) date = dateMatch[0];
        }
      }

      return {
        file,
        slug,
        category,
        displayCategory:
          typeof displayCategory === "string" ? displayCategory : "General",
        title: data.title || slug,
        date,
        url: `${SITE_URL}/${category}/${slug}/`,
        ref: `${category}/${slug}`,
        content: content.trim(),
      };
    });

  // Sort newest-first to match the homepage feed
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

function rewritePostMarkdown(markdown) {
  const lines = markdown.split(/\r?\n/);
  let inFence = false;
  let fenceChar = "";

  const rewritten = lines.map((line) => {
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/);
    if (fenceMatch) {
      const marker = fenceMatch[1][0];
      if (!inFence) {
        inFence = true;
        fenceChar = marker;
      } else if (marker === fenceChar) {
        inFence = false;
        fenceChar = "";
      }
      return line;
    }

    if (inFence) return line;

    // Demote headings by 3 levels so post headings nest cleanly under ### Article Title
    const headingMatch = line.match(/^(#{1,6})(\s+.*)$/);
    let updated = headingMatch
      ? `${"#".repeat(Math.min(6, headingMatch[1].length + 3))}${headingMatch[2]}`
      : line;

    // Rewrite root-relative image/link paths to absolute URLs so off-site consumers resolve them
    updated = updated
      .replace(/\]\(\/([^)\s]+)\)/g, `](${SITE_URL}/$1)`)
      .replace(/(<img\s+[^>]*src=["'])\/([^"']+)(["'])/gi, `$1${SITE_URL}/$2$3`);

    return updated;
  });

  return rewritten.join("\n").trim();
}

function extractHomepage() {
  const filePath = path.join(process.cwd(), "src/app/page.tsx");
  if (!fs.existsSync(filePath)) return "";

  const content = fs.readFileSync(filePath, "utf8");
  const heroMatch = content.match(
    /\{\/\*\s*Hero Section\s*\*\/\}[\s\S]*?<\/section>/,
  );
  if (!heroMatch) return "";

  const hero = heroMatch[0];
  const h1Match = hero.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  const paragraphs = [...hero.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)]
    .map((m) => cleanText(m[1]))
    .filter(Boolean);

  const lines = ["## Homepage", ""];
  if (h1Match) {
    lines.push(`**${cleanText(h1Match[1])}**`, "");
  }
  paragraphs.forEach((p) => {
    lines.push(p, "");
  });

  return lines.join("\n");
}

function extractAboutPage() {
  const filePath = path.join(process.cwd(), "src/app/about/page.tsx");
  if (!fs.existsSync(filePath)) return "";

  const content = fs.readFileSync(filePath, "utf8");
  const lines = ["## About", ""];

  const taglineMatch = content.match(
    /<p className="text-sm text-muted-foreground mb-6">([\s\S]*?)<\/p>/,
  );
  if (taglineMatch) {
    lines.push(`*${cleanText(taglineMatch[1])}*`, "");
  }

  const proseMatch = content.match(/<div className="prose[^>]*>([\s\S]*?)<\/div>/);
  if (proseMatch) {
    const paragraphs = [...proseMatch[1].matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)]
      .map((m) => cleanText(m[1]))
      .filter(Boolean);
    paragraphs.forEach((p) => {
      lines.push(p, "");
    });
  }

  const timelineMatch = content.match(
    /\{\/\*\s*Professional Experience Timeline\s*\*\/\}([\s\S]*?)<div className="border-t/,
  );
  if (timelineMatch) {
    lines.push("### Experience", "");
    const entryRegex =
      /<h4[^>]*>([\s\S]*?)<\/h4>\s*<span[^>]*>([\s\S]*?)<\/span>\s*<\/div>\s*<p[^>]*>([\s\S]*?)<\/p>\s*<p[^>]*>([\s\S]*?)<\/p>/g;
    let match;
    while ((match = entryRegex.exec(timelineMatch[1])) !== null) {
      const company = cleanText(match[1]);
      const period = cleanText(match[2]);
      const role = cleanText(match[3]);
      const summary = cleanText(match[4]);
      lines.push(`- **${company}** (${period}) — *${role}*: ${summary}`);
    }
    lines.push("");
  }

  return lines.join("\n");
}

function renderProjects(projects, postByRef) {
  const lines = ["## Projects", ""];

  projects.forEach((project) => {
    const companion = project.postRef ? postByRef.get(project.postRef) : null;
    const dateLabel = project.date || companion?.date || project.status || "";

    lines.push(`### ${project.title}`, "");
    if (dateLabel) lines.push(`- **Date:** ${dateLabel}`);
    lines.push(`- **Category:** ${project.displayCategory}`);
    if (project.highlight) lines.push(`- **Highlight:** ${project.highlight}`);
    lines.push(`- **URL:** ${project.url}`);
    if (project.repoUrl) lines.push(`- **GitHub:** ${project.repoUrl}`);
    if (companion) {
      lines.push(`- **Companion article:** [${companion.title}](${companion.url})`);
    }
    lines.push("", project.description, "");
  });

  return lines.join("\n");
}

function renderArticles(posts, projectByPostRef) {
  const lines = ["## Articles", ""];

  posts.forEach((post, index) => {
    const project = projectByPostRef.get(post.ref);

    if (index > 0) {
      lines.push("---", "");
    }

    lines.push(`### ${post.title}`, "");
    lines.push(`- **Date:** ${post.date}`);
    lines.push(`- **Category:** ${post.displayCategory}`);
    lines.push(`- **URL:** ${post.url}`);
    if (project) {
      const highlightSuffix = project.highlight ? ` (${project.highlight})` : "";
      lines.push(
        `- **Related project:** [${project.title}](${project.url})${highlightSuffix}`,
      );
      if (project.repoUrl) {
        lines.push(`- **Project GitHub:** ${project.repoUrl}`);
      }
    }
    lines.push("", rewritePostMarkdown(post.content), "");
  });

  return lines.join("\n");
}

function main() {
  const outputArg = process.argv[2] || "public/georgesung.md";
  const outputPath = path.isAbsolute(outputArg)
    ? outputArg
    : path.join(process.cwd(), outputArg);

  const projects = loadProjects();
  const posts = loadPosts();

  const postByRef = new Map(posts.map((p) => [p.ref, p]));
  const projectByPostRef = new Map(
    projects.filter((p) => p.postRef).map((p) => [p.postRef, p]),
  );

  const header = [
    "# George Sung — georgesung.com",
    "",
    `- **Website:** ${SITE_URL}/`,
    `- **About:** ${SITE_URL}/about/`,
    "- **LinkedIn:** https://www.linkedin.com/in/georgesung/",
    "- **GitHub:** https://github.com/georgesung",
    "- **HuggingFace:** https://huggingface.co/georgesung",
    `- **Generated:** ${new Date().toISOString().split("T")[0]}`,
    `- **Contents:** Homepage, About, ${projects.length} Projects, ${posts.length} Articles`,
    "",
  ].join("\n");

  const fullMarkdown = [
    header,
    extractHomepage(),
    extractAboutPage(),
    renderProjects(projects, postByRef),
    renderArticles(posts, projectByPostRef),
  ]
    .filter(Boolean)
    .join("\n");

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, fullMarkdown.trimEnd() + "\n", "utf8");
  console.log(
    `Generated ${path.relative(process.cwd(), outputPath)} (${projects.length} projects, ${posts.length} articles)`,
  );
}

main();
