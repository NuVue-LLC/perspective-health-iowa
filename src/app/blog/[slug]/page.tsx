import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ShieldAlert } from "lucide-react";
import { CTABanner } from "@/components/home/CTABanner";
import { SITE_CONFIG } from "@/lib/constants";
import { formatPostDate, getAllPosts, getPost } from "@/lib/blog";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export const dynamicParams = false;

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      authors: post.author ? [post.author.name] : undefined,
    },
  };
}

// Components the posts can use inside the MDX.
const mdxComponents = {
  // Outside links open in a new tab; site links stay in the same tab.
  a: ({ href = "", children }: { href?: string; children?: ReactNode }) =>
    href.startsWith("http") ? (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ) : (
      <a href={href}>{children}</a>
    ),
  SafetyNote: ({ children }: { children?: ReactNode }) => (
    <aside className="not-prose my-10 flex gap-4 rounded-2xl border-l-8 border-purple bg-purple-50 p-6 sm:p-7">
      <ShieldAlert className="mt-1 h-6 w-6 shrink-0 text-purple" aria-hidden />
      <div className="text-lg leading-relaxed text-charcoal [&_p]:m-0 [&_strong]:text-purple-700">
        {children}
      </div>
    </aside>
  ),
  // Always the clinic's number from SITE_CONFIG, so it can't drift.
  ClinicPhone: () => (
    <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="font-bold whitespace-nowrap">
      {SITE_CONFIG.phone}
    </a>
  ),
};

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const url = `${SITE_CONFIG.url}/blog/${post.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: url,
    url,
    author: post.author
      ? {
          "@type": "Person",
          name: `${post.author.name}, ${post.author.credentials}`,
          jobTitle: post.author.title,
          worksFor: { "@id": "https://perspectivehealthiowa.com/#organization" },
        }
      : { "@id": "https://perspectivehealthiowa.com/#organization" },
    publisher: { "@id": "https://perspectivehealthiowa.com/#organization" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article>
        <header className="bg-charcoal geometric-pattern pt-36 pb-9 lg:pt-40 lg:pb-11">
          <div className="section-container max-w-4xl">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-teal-300 hover:text-white mb-4"
            >
              <ArrowLeft size={16} />
              All articles
            </Link>

            <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-brand-periwinkle mb-3">
              {post.topic ? `${post.topic} · ` : ""}
              {formatPostDate(post.date)}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight text-white">
              {post.titleLead && post.titleAccent ? (
                <>
                  {post.titleLead}{" "}
                  <span className="text-teal-400">{post.titleAccent}</span>
                </>
              ) : (
                post.title
              )}
            </h1>
            <div className="w-20 h-1.5 bg-teal rounded-full mt-5" />

            {post.author && (
              <div className="flex items-center gap-4 mt-5">
                <Image
                  src={post.author.image}
                  alt={post.author.imageAlt}
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-full object-cover object-top ring-2 ring-white/70 shadow"
                />
                <p className="leading-tight">
                  <span className="block font-bold text-white">
                    {post.author.name}, {post.author.credentials}
                  </span>
                  <span className="block text-sm text-white/70">
                    {post.author.title}
                  </span>
                </p>
              </div>
            )}
          </div>
        </header>

        <div className="bg-white py-12 lg:py-16">
          <div className="section-container max-w-3xl">
            <div className="prose prose-lg max-w-none prose-headings:font-extrabold prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-4 prose-a:font-medium prose-a:underline-offset-2 prose-strong:text-charcoal prose-li:marker:text-teal prose-li:marker:font-bold first:prose-p:text-xl first:prose-p:leading-relaxed">
              <MDXRemote
                source={post.content}
                components={mdxComponents}
                options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
              />
            </div>
          </div>
        </div>
      </article>

      <CTABanner
        heading="Want a personalized plan?"
        subtext="We can help you find the root cause. Call us or send a message to get started."
      />
    </>
  );
}
