"use client";

import { useState } from "react";
import Link from "next/link";

export interface HomePostItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  coverImage: string;
}

const FILTERS = [
  { id: "all", label: "All Guides" },
  { id: "book-nook", label: "Book Nooks" },
  { id: "dollhouse", label: "Miniature Houses" },
  { id: "metal", label: "Metal & 3D Models" },
  { id: "tools", label: "Glue, Lights & Tools" },
];

function matchesFilter(post: HomePostItem, filterId: string): boolean {
  if (filterId === "all") return true;
  const hay = `${post.title} ${post.category} ${post.slug}`.toLowerCase();
  if (filterId === "book-nook") {
    return /book[\s-]?nook|rolife|cutebee|nooktales/.test(hay);
  }
  if (filterId === "dollhouse") {
    return /dollhouse|miniature house|greenhouse|greenleaf/.test(hay);
  }
  if (filterId === "metal") {
    return /metal|piececool|rokr|wooden puzzle|3d/.test(hay);
  }
  if (filterId === "tools") {
    return /glue|adhesive|light|led|tool|nipper|dremel|proxxon|lamp|troubleshoot/.test(
      hay
    );
  }
  return true;
}

export default function HomeGuidesGrid({ posts }: { posts: HomePostItem[] }) {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filtered = posts
    .filter((p) => matchesFilter(p, activeFilter))
    .slice(0, 6);

  const visiblePosts = filtered.length > 0 ? filtered : posts.slice(0, 6);

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-7">
        {FILTERS.map((f) => {
          const active = activeFilter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setActiveFilter(f.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition ${
                active
                  ? "bg-[#132238] text-white border-[#132238]"
                  : "bg-white text-[#132238] border-[#D9CEB8] hover:border-[#132238]"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Real Firestore Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visiblePosts.map((post) => (
          <article
            key={post.id}
            className="group bg-white rounded-2xl overflow-hidden border border-[#D9CEB8] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col"
          >
            <Link
              href={`/blog/${post.slug}`}
              className="block aspect-[16/10] bg-[#F3EBDC] overflow-hidden"
            >
              {post.coverImage ? (
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">
                  Crafts&amp;Kits Guide
                </div>
              )}
            </Link>

            <div className="p-5 flex flex-col flex-grow">
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#8C6A1E] mb-1.5">
                {post.category || "Build Guide"}
              </p>
              <Link href={`/blog/${post.slug}`}>
                <h3 className="font-serif font-bold text-xl text-[#132238] leading-snug group-hover:text-blue-800 transition mb-2">
                  {post.title}
                </h3>
              </Link>
              <p className="text-sm text-[#4B5563] leading-relaxed mb-4 flex-grow">
                {post.excerpt}
              </p>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1 text-sm font-extrabold text-[#132238] underline decoration-[#C59B43] decoration-2 underline-offset-4 hover:text-[#8C6A1E] mt-auto"
              >
                Read the guide &rarr;
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}