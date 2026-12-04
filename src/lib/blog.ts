import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { PROVIDERS } from "@/lib/constants";

// Blog posts live in content/blog/*.mdx. The file name is the URL slug.
// Post wording is supplied by the clinic: do not edit it without asking them.

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export interface BlogPost {
  slug: string;
  title: string;
  /** Optional two-tone headline: lead in charcoal, accent in teal. */
  titleLead?: string;
  titleAccent?: string;
  description: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  topic?: string;
  author?: {
    name: string;
    credentials: string;
    title: string;
    image: string;
    imageAlt: string;
  };
  content: string;
}

function readPost(fileName: string): BlogPost {
  const slug = fileName.replace(/\.mdx$/, "");
  const raw = fs.readFileSync(path.join(BLOG_DIR, fileName), "utf8");
  const { data, content } = matter(raw);
  const provider = PROVIDERS.find((p) => p.id === data.author);

  return {
    slug,
    title: data.title,
    titleLead: data.titleLead,
    titleAccent: data.titleAccent,
    description: data.description,
    date: data.date,
    topic: data.topic,
    author: provider
      ? {
          name: provider.name,
          credentials: provider.credentials,
          title: provider.title,
          image: provider.image,
          imageAlt: provider.imageAlt,
        }
      : undefined,
    content,
  };
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map(readPost)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): BlogPost | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function formatPostDate(date: string): string {
  // Noon UTC keeps the calendar day stable in every US time zone.
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "America/Chicago",
  });
}
