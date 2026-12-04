import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CTABanner } from "@/components/home/CTABanner";
import { formatPostDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Plain-language health articles from the providers at Perspective Health Iowa in Urbandale: stress, gut health, hormones and more.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog | Perspective Health Iowa",
    description:
      "Plain-language health articles from the providers at Perspective Health Iowa.",
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <>
      <section className="bg-charcoal geometric-pattern pt-36 pb-10 lg:pt-40 lg:pb-12">
        <div className="section-container max-w-5xl">
          <p className="font-script text-4xl sm:text-5xl text-white mb-2">
            From our providers
          </p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white uppercase leading-[0.95] tracking-tight">
            Health, <span className="text-teal">made simple.</span>
          </h1>
          <div className="w-20 h-1.5 bg-purple rounded-full mt-6" />
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="section-container max-w-5xl">
          <ul className="grid grid-cols-1 gap-8">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block rounded-2xl border border-gray-200 border-l-8 border-l-teal bg-white p-7 sm:p-10 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                >
                  <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-purple mb-3">
                    {post.topic ? `${post.topic} · ` : ""}
                    {formatPostDate(post.date)}
                  </p>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-charcoal leading-tight group-hover:text-teal transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 text-lg leading-relaxed mt-4 max-w-3xl">
                    {post.description}
                  </p>
                  <p className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    {post.author && (
                      <span className="text-sm text-gray-500">
                        By {post.author.name}, {post.author.credentials}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-2 font-semibold text-teal">
                      Read the article
                      <ArrowRight
                        size={18}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </span>
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
