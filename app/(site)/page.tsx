import type { Metadata } from "next";
import NewsletterForm from "../components/NewsletterForm";
import Link from "next/link";
import { collection, getDocs, query } from "firebase/firestore";
import { db } from "@/app/lib/firebase";
import { Ruler, Droplets, LifeBuoy, ArrowRight } from "lucide-react";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "DIY Miniature Craft Kits & Book Nooks (2027) | CraftsAndKits",
  description:
    "Discover the best DIY miniature craft kits and book nooks for 2027. Honest build reviews, beginner buying guides, free calculators, and tool tips by Rashy Michaels.",
  alternates: {
    canonical: "https://www.craftsandkits.com/",
  },
  openGraph: {
    title: "DIY Miniature Craft Kits & Book Nooks (2027) | CraftsAndKits",
    description:
      "Honest DIY miniature craft kit reviews, beginner book nook buying guides, free builder calculators, and workbench tool recommendations.",
    url: "https://www.craftsandkits.com/",
    siteName: "CraftsAndKits",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DIY Miniature Craft Kits & Book Nooks (2027) | CraftsAndKits",
    description:
      "Discover the best DIY miniature craft kits and book nooks for 2027. Honest build reviews, beginner buying guides, and tool tips.",
  },
};

function getCleanExcerpt(post: any, maxLength = 220): string {
  const source =
    post?.excerpt || post?.metaDescription || post?.content || post?.body || "";
  const plain = String(source)
    .replace(
      /\[(?:WINNER_BOX|QUICK_PICK|AMAZON_CARD|BOUNTY_BUTTON|GUMROAD_BOX|IMAGE)[\s\S]*?\]/gi,
      " "
    )
    .replace(/ADVERTISEMENT/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#*_`>~-]/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (plain.length <= maxLength) return plain;
  return plain.slice(0, maxLength).replace(/\s+\S*$/, "") + "…";
}

function isValidAffiliateUrl(url?: string): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed === "#") return false;
  if (/YOUR-TAG-20|YOUR_TAG|link\.amazon/i.test(trimmed)) return false;
  return /^https?:\/\//i.test(trimmed);
}

const POPULAR_GUIDES = [
  {
    title: "5 Best Beginner DIY Book Nook Kits (No Painting)",
    href: "/blog/5-best-diy-book-nook-kits-beginners",
    tag: "Buying Guide",
  },
  {
    title: "The Essential Miniature Kit Toolkit: What You Actually Need",
    href: "/blog/essential-miniature-toolkit",
    tag: "Workbench",
  },
  {
    title: "Best Glue for Miniature House Kits (And Which Ruin Wood)",
    href: "/blog/best-glue-for-miniatures-guide",
    tag: "Workbench",
  },
  {
    title: "Miniature Lights Troubleshooting Guide (Dead LEDs & Wires)",
    href: "/blog/miniature-lights-troubleshooting-guide",
    tag: "Troubleshooting",
  },
  {
    title: "Cutebee vs. Rolife: Which Miniature Brand Is Better?",
    href: "/blog/cutebee-vs-rolife-which-miniature-house-brand-is-better-2025-comparison",
    tag: "Comparison",
  },
];

const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "CraftsAndKits",
  url: "https://www.craftsandkits.com/",
  description:
    "Hands-on DIY miniature craft kit reviews, beginner book nook guides, free builder calculators, and workbench tool recommendations by Rashy Michaels.",
  publisher: {
    "@type": "Organization",
    name: "CraftsAndKits",
    url: "https://www.craftsandkits.com/",
  },
};

export default async function HomePage() {
  const blogQuery = query(collection(db, "blog"));
  const reviewsQuery = query(collection(db, "reviews"));

  const [blogSnap, reviewsSnap] = await Promise.all([
    getDocs(blogQuery),
    getDocs(reviewsQuery),
  ]);

  const getTime = (p: any) =>
    new Date(p.updatedAt || p.createdAt || p._createdAt || 0).getTime();

  const blogPosts = blogSnap.docs
    .map((doc) => ({ id: doc.id, ...(doc.data() as any) }))
    .filter((post) => post.status === "published" || !post.status)
    .sort((a, b) => getTime(b) - getTime(a));

  const reviewPosts = reviewsSnap.docs
    .map((doc) => ({ id: doc.id, ...(doc.data() as any) }))
    .filter((post) => post.status === "published" || !post.status)
    .sort((a, b) => getTime(b) - getTime(a));

  const mixedPosts = [...blogPosts, ...reviewPosts].sort(
    (a, b) => getTime(b) - getTime(a)
  );

  const heroPost: any = mixedPosts[0];
  const subFeaturedPosts: any[] = mixedPosts.slice(1, 3);
  const latestPosts: any[] = mixedPosts.slice(3, 8);

  const featuredIds = new Set(
    [
      heroPost?.id,
      ...subFeaturedPosts.map((p) => p.id),
      ...latestPosts.map((p) => p.id),
    ].filter(Boolean)
  );

  const bottomRowPosts: any[] = blogPosts
    .filter((p) => !featuredIds.has(p.id))
    .slice(0, 4);

  const toolsQuery = query(collection(db, "tools"));
  const toolsSnap = await getDocs(toolsQuery);

  let topTools: any[] = toolsSnap.docs
    .map((doc) => ({ id: doc.id, ...(doc.data() as any) }))
    .filter((tool) => isValidAffiliateUrl(tool.affiliateLink));

  topTools.sort((a, b) => getTime(b) - getTime(a));
  topTools = topTools.slice(0, 3);

  return (
    <div className="max-w-[1400px] mx-auto px-4 py-8 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_SCHEMA) }}
      />

      {/* Top Disclosure */}
      <div className="text-center text-sm text-gray-600 mb-6 pb-4 border-b border-gray-200">
        We independently review and label everything we recommend. When you buy
        through our links, we may earn a commission.
        <Link
          href="/how-we-test"
          className="font-semibold text-gray-900 hover:underline ml-1"
        >
          Learn more &rsaquo;
        </Link>
      </div>

      {/* EDITORIAL SEO HERO HEADER */}
      <header className="max-w-4xl mx-auto text-center mb-8 px-2">
        <p className="text-xs font-extrabold uppercase tracking-widest text-blue-700 mb-2">
          2027 Buying Guides &amp; Workbench Reviews
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-bold text-gray-900 leading-tight tracking-tight mb-3">
          DIY Miniature Craft Kits, Book Nooks &amp; Honest Build Guides
        </h1>
        <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
          Hands-on assembly reviews of Rolife, Cutebee, Hands Craft, and ROKR
          miniature kits—paired with beginner toolkits, glue guides, and free
          workbench calculators by{" "}
          <Link
            href="/about"
            className="font-semibold text-gray-900 hover:underline"
          >
            Rashy Michaels
          </Link>
          .
        </p>
      </header>

      {/* CUSTOMER JOURNEY BAR */}
      <section
        aria-label="Start exploring CraftsAndKits"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
      >
        <Link
          href="/blog"
          className="p-4 rounded-xl border border-gray-200 bg-white hover:border-gray-900 transition shadow-sm"
        >
          <p className="text-[11px] font-bold uppercase tracking-widest text-blue-700 mb-1">
            Step 1 · Pick a Kit
          </p>
          <h2 className="font-bold text-gray-900 text-base">
            Buying Guides &amp; Comparisons
          </h2>
          <p className="text-xs text-gray-600 mt-1">
            Rolife, Cutebee, ROKR &amp; beginner book nook picks.
          </p>
        </Link>

        <Link
          href="/tools"
          className="p-4 rounded-xl border border-gray-200 bg-white hover:border-gray-900 transition shadow-sm"
        >
          <p className="text-[11px] font-bold uppercase tracking-widest text-emerald-700 mb-1">
            Step 2 · Tools &amp; Calculators
          </p>
          <h2 className="font-bold text-gray-900 text-base">
            Builder&apos;s Toolkit &amp; Free Apps
          </h2>
          <p className="text-xs text-gray-600 mt-1">
            Scale converter, glue selector, repair helper &amp; gear.
          </p>
        </Link>

        <Link
          href="/free-checklist"
          className="p-4 rounded-xl border border-amber-300 bg-amber-50/60 hover:border-amber-600 transition shadow-sm"
        >
          <p className="text-[11px] font-bold uppercase tracking-widest text-amber-800 mb-1">
            Free Download
          </p>
          <h2 className="font-bold text-gray-900 text-base">
            Printable Pre-Build Checklist
          </h2>
          <p className="text-xs text-gray-700 mt-1">
            Free 1-page workbench sheet so you never lose a tiny part.
          </p>
        </Link>

        <Link
          href="/handbook"
          className="p-4 rounded-xl border border-[#C59B43] bg-[#132238] text-white hover:bg-[#1b304f] transition shadow-sm"
        >
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#C59B43] mb-1">
            Workshop Guide · $12
          </p>
          <h2 className="font-bold text-white text-base">
            Miniature Rescue Handbook
          </h2>
          <p className="text-xs text-slate-200 mt-1">
            25 fixes for snapped tabs, fogged plastic &amp; dead LEDs.
          </p>
        </Link>
      </section>

      {/* TOP MAGAZINE SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16 items-start">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-3 order-2 lg:order-1 flex flex-col gap-10">
          <NewsletterForm />

          <div>
            <h2 className="text-2xl font-serif font-bold text-gray-900 border-b-[3px] border-gray-900 pb-2 mb-5 tracking-tight">
              The latest
            </h2>
            <div className="flex flex-col gap-6">
              {latestPosts.map((post: any) => (
                <article
                  key={post.id}
                  className="group border-b border-gray-100 pb-5 last:border-0"
                >
                  <Link href={`/blog/${post.slug || post.id}`}>
                    <h3 className="text-[17px] font-bold text-gray-900 leading-snug group-hover:text-blue-700 transition duration-150 mb-1">
                      {post.title || "Untitled"}
                    </h3>
                  </Link>
                  <p className="text-[11px] font-bold text-blue-700 uppercase tracking-widest mt-2">
                    {post.category || "Review"}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* CENTER COLUMN: HERO + 2 SUB-FEATURES + POPULAR GUIDES */}
        <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-10">
          {heroPost ? (
            <article className="group flex flex-col pb-8 border-b border-gray-200">
              {heroPost.coverImage && (
                <Link
                  href={`/blog/${heroPost.slug || heroPost.id}`}
                  className="block overflow-hidden rounded-sm shadow-sm"
                >
                  <img
                    src={heroPost.coverImage}
                    alt={heroPost.title}
                    className="w-full aspect-[16/10] object-cover bg-gray-100 group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </Link>
              )}
              <div className="border-b-[5px] border-gray-900 mt-5 mb-4 w-16"></div>
              <p className="text-xs font-bold text-blue-700 uppercase tracking-widest mb-2">
                {heroPost.category || "Featured"}
              </p>
              <Link href={`/blog/${heroPost.slug || heroPost.id}`}>
                <h2 className="text-3xl md:text-4xl lg:text-[42px] font-serif font-bold text-gray-900 mb-4 leading-tight tracking-tight group-hover:text-gray-700 transition">
                  {heroPost.title || "Untitled Post"}
                </h2>
              </Link>

              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                {getCleanExcerpt(heroPost, 220)}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-gray-500 font-medium text-sm">
                  by{" "}
                  <Link
                    href="/about"
                    className="text-gray-900 font-bold hover:underline"
                  >
                    Rashy Michaels
                  </Link>
                </p>
                <Link
                  href={`/blog/${heroPost.slug || heroPost.id}`}
                  className="inline-flex items-center font-bold text-sm text-white bg-gray-900 hover:bg-black px-5 py-2.5 rounded-lg transition"
                >
                  Read Full Guide &rarr;
                </Link>
              </div>
            </article>
          ) : (
            <div className="bg-gray-50 h-[400px] flex items-center justify-center text-gray-400 font-medium border border-dashed border-gray-300">
              Publish a post to see it featured here.
            </div>
          )}

          {/* 2-COLUMN SUB-FEATURED ARTICLES */}
          {subFeaturedPosts.length > 0 && (
            <div>
              <h2 className="text-xl font-serif font-bold text-gray-900 mb-5 tracking-tight">
                More Featured Guides
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {subFeaturedPosts.map((post: any) => (
                  <article key={post.id} className="group flex flex-col">
                    <Link
                      href={`/blog/${post.slug || post.id}`}
                      className="block overflow-hidden bg-gray-100 aspect-[4/3] mb-3 rounded-sm"
                    >
                      {post.coverImage ? (
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full border border-gray-200" />
                      )}
                    </Link>
                    <p className="text-[10px] font-bold text-blue-700 uppercase tracking-widest mb-1">
                      {post.category || "Guide"}
                    </p>
                    <Link href={`/blog/${post.slug || post.id}`}>
                      <h3 className="text-lg font-bold text-gray-900 leading-snug group-hover:text-blue-700 transition mb-2">
                        {post.title}
                      </h3>
                    </Link>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {getCleanExcerpt(post, 115)}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* POPULAR BUILDER GUIDES BOX */}
          <div className="bg-[#FAF6EE] border border-[#D9CEB8] rounded-xl p-6">
            <h2 className="text-lg font-serif font-bold text-[#132238] mb-4">
              Most Popular Builder Guides
            </h2>
            <ul className="divide-y divide-[#D9CEB8]/70">
              {POPULAR_GUIDES.map((guide) => (
                <li key={guide.href} className="py-3 first:pt-0 last:pb-0">
                  <Link
                    href={guide.href}
                    className="group flex items-center justify-between gap-4"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#8C6A1E] block">
                        {guide.tag}
                      </span>
                      <span className="font-bold text-sm text-[#132238] group-hover:text-blue-700 transition">
                        {guide.title}
                      </span>
                    </div>
                    <span className="text-gray-400 group-hover:text-gray-900 font-bold shrink-0">
                      &rarr;
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-3 order-3 lg:order-3">
          <h2 className="text-2xl font-serif font-bold text-gray-900 border-b-[1px] border-gray-900 pb-2 mb-3 tracking-tight">
            Latest Tools
          </h2>
          <p className="text-[15px] text-gray-600 mb-8 leading-relaxed">
            Essential workbench tools for cleaner cuts, tighter joints, and less
            eye strain.
          </p>

          {topTools.length > 0 ? (
            <div className="flex flex-col gap-10">
              {topTools.map((tool: any) => (
                <div key={tool.id} className="group flex flex-col">
                  <a
                    href={tool.affiliateLink}
                    target="_blank"
                    rel="sponsored noopener"
                    className="mb-3 block bg-white shadow-sm hover:shadow-md transition rounded-sm overflow-hidden"
                  >
                    <div className="w-full aspect-square bg-gray-50 flex items-center justify-center overflow-hidden border border-gray-200">
                      {tool.image ? (
                        <img
                          src={tool.image}
                          alt={tool.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <span className="text-gray-400 text-xs">No Image</span>
                      )}
                    </div>
                  </a>
                  <a
                    href={tool.affiliateLink}
                    target="_blank"
                    rel="sponsored noopener"
                    className="font-bold text-gray-900 text-lg leading-tight hover:underline mb-2 decoration-2 underline-offset-2"
                  >
                    {tool.title}
                  </a>
                  <div className="text-[15px]">
                    <span className="text-[#0a7a5f] font-bold">
                      {tool.price}
                    </span>
                    {tool.originalPrice && (
                      <span className="text-gray-500 line-through ml-2">
                        {tool.originalPrice}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-5 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-600">
              Browse our tested workbench picks and free calculators on the{" "}
              <Link href="/tools" className="font-bold text-gray-900 underline">
                Building Tools page
              </Link>
              .
            </div>
          )}
        </div>
      </div>

      {/* FREE INTERACTIVE BUILDER TOOLS SHOWCASE */}
      <section className="mb-16 border-t border-gray-200 pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-blue-700 mb-1">
              Free Workbench Utilities
            </p>
            <h2 className="text-2xl font-serif font-bold text-gray-900 tracking-tight">
              Interactive Miniature Builder Tools
            </h2>
          </div>
          <Link
            href="/tools"
            className="text-sm font-bold text-gray-600 hover:text-gray-900 transition"
          >
            All tools &amp; gear &rsaquo;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            href="/tools/scale-calculator"
            className="group p-6 rounded-xl border border-[#D9CEB8] bg-[#FAF6EE]/60 hover:border-[#132238] hover:shadow-md transition flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#132238] bg-[#F4E8CC] px-3 py-1 rounded-full mb-3">
                <Ruler size={14} /> Scale Math
              </div>
              <h3 className="text-lg font-bold text-[#132238] group-hover:text-blue-700 transition mb-2">
                Miniature Scale Calculator
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                Convert real-world measurements into 1:12, 1:20, 1:24, 1:48, or
                custom miniature scales in mm, cm, and inches.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#132238] group-hover:text-blue-700">
              Launch Calculator <ArrowRight size={15} />
            </span>
          </Link>

          <Link
            href="/tools/adhesive-selector"
            className="group p-6 rounded-xl border border-[#D9CEB8] bg-[#FAF6EE]/60 hover:border-[#132238] hover:shadow-md transition flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-900 bg-emerald-100 px-3 py-1 rounded-full mb-3">
                <Droplets size={14} /> Safe Glues
              </div>
              <h3 className="text-lg font-bold text-[#132238] group-hover:text-emerald-800 transition mb-2">
                Miniature Adhesive Selector
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                Pick any two surfaces—MDF wood, wallpaper, clear windows, or LED
                wires—to get the safest non-fogging glue.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#132238] group-hover:text-emerald-800">
              Match Your Glue <ArrowRight size={15} />
            </span>
          </Link>

          <Link
            href="/tools/troubleshooting-assistant"
            className="group p-6 rounded-xl border border-[#D9CEB8] bg-[#FAF6EE]/60 hover:border-[#132238] hover:shadow-md transition flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-900 bg-amber-100 px-3 py-1 rounded-full mb-3">
                <LifeBuoy size={14} /> Kit Rescue
              </div>
              <h3 className="text-lg font-bold text-[#132238] group-hover:text-amber-800 transition mb-2">
                Troubleshooting Assistant
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                Get step-by-step workbench fixes for dead LEDs, snapped wood
                tabs, fogged acrylic, warped MDF, and metal joints.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#132238] group-hover:text-amber-800">
              Diagnose a Problem <ArrowRight size={15} />
            </span>
          </Link>
        </div>
      </section>

      {/* LATEST FROM THE BLOG */}
      {bottomRowPosts.length > 0 && (
        <div className="mb-16 border-t border-gray-200 pt-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-serif font-bold text-gray-900 tracking-tight">
              Latest from the Blog
            </h2>
            <Link
              href="/blog"
              className="text-sm font-bold text-gray-600 hover:text-gray-900 transition"
            >
              All articles &rsaquo;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bottomRowPosts.map((post: any) => (
              <article key={post.id} className="group flex flex-col">
                <Link
                  href={`/blog/${post.slug || post.id}`}
                  className="block overflow-hidden bg-gray-100 aspect-[4/3] mb-3 rounded-sm"
                >
                  {post.coverImage ? (
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full border border-gray-200"></div>
                  )}
                </Link>
                <p className="text-[10px] font-bold text-blue-700 uppercase tracking-widest mb-1">
                  {post.category || "Article"}
                </p>
                <Link href={`/blog/${post.slug || post.id}`}>
                  <h3 className="text-lg font-bold text-gray-900 leading-snug group-hover:text-blue-700 transition">
                    {post.title}
                  </h3>
                </Link>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* EXPLORE BY CATEGORY */}
      <div className="mb-10">
        <div className="flex items-center justify-between border-b-2 border-gray-900 pb-2 mb-8">
          <h2 className="text-2xl font-serif font-bold text-gray-900 tracking-tight">
            Explore by Category
          </h2>
          <Link
            href="/reviews"
            className="text-sm font-bold text-gray-600 hover:text-gray-900 transition"
          >
            View all &rsaquo;
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <Link
            href="/reviews?cat=book-nooks"
            className="group flex flex-col items-center justify-center p-8 bg-white border border-gray-100 rounded-lg shadow-sm hover:shadow-md hover:border-gray-200 transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-full bg-stone-100 text-stone-600 flex items-center justify-center mb-4 group-hover:bg-gray-900 group-hover:text-white transition-colors duration-300">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
              </svg>
            </div>
            <h3 className="font-sans font-bold text-[15px] sm:text-lg text-gray-900 tracking-wide uppercase text-center">
              Book Nooks
            </h3>
          </Link>

          <Link
            href="/reviews?cat=dollhouses"
            className="group flex flex-col items-center justify-center p-8 bg-white border border-gray-100 rounded-lg shadow-sm hover:shadow-md hover:border-gray-200 transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-full bg-stone-100 text-stone-600 flex items-center justify-center mb-4 group-hover:bg-gray-900 group-hover:text-white transition-colors duration-300">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </div>
            <h3 className="font-sans font-bold text-[15px] sm:text-lg text-gray-900 tracking-wide uppercase text-center">
              Dollhouses
            </h3>
          </Link>

          <Link
            href="/reviews?cat=metal-models"
            className="group flex flex-col items-center justify-center p-8 bg-white border border-gray-100 rounded-lg shadow-sm hover:shadow-md hover:border-gray-200 transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-full bg-stone-100 text-stone-600 flex items-center justify-center mb-4 group-hover:bg-gray-900 group-hover:text-white transition-colors duration-300">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                <line x1="12" y1="22.08" x2="12" y2="12" />
              </svg>
            </div>
            <h3 className="font-sans font-bold text-[15px] sm:text-lg text-gray-900 tracking-wide uppercase text-center">
              Metal Models
            </h3>
          </Link>

          <Link
            href="/tools"
            className="group flex flex-col items-center justify-center p-8 bg-white border border-gray-100 rounded-lg shadow-sm hover:shadow-md hover:border-gray-200 transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-full bg-stone-100 text-stone-600 flex items-center justify-center mb-4 group-hover:bg-gray-900 group-hover:text-white transition-colors duration-300">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
              </svg>
            </div>
            <h3 className="font-sans font-bold text-[15px] sm:text-lg text-gray-900 tracking-wide uppercase text-center">
              Building Tools
            </h3>
          </Link>
        </div>
      </div>
    </div>
  );
}
