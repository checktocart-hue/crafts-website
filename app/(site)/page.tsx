import type { Metadata } from "next";
import Link from "next/link";
import { collection, getDocs, query } from "firebase/firestore";
import { db } from "@/app/lib/firebase";
import { CheckCircle2, ArrowRight, BookOpen, Wrench, Tag } from "lucide-react";
import HomeWorkbenchTabs from "@/components/HomeWorkbenchTabs";
import HomeGuidesGrid, { HomePostItem } from "@/components/HomeGuidesGrid";
import HomeChecklistSubscribe from "@/components/HomeChecklistSubscribe";

export const revalidate = 60;

export const metadata: Metadata = {
  title:
    "Crafts&Kits | DIY Miniature Craft Kits, Book Nooks & Honest Build Guides",
  description:
    "Independent DIY miniature kit reviews, book nook buying guides, free scale and adhesive calculators, and step-by-step repair tutorials by Rashy Michaels.",
  alternates: {
    canonical: "https://www.craftsandkits.com/",
  },
};

// OPTIONAL: Drop a dedicated wide book nook photo at public/images/home/hero-book-nook.jpg
// and set this to "/images/home/hero-book-nook.jpg". Leave "" to auto-pick from your real posts.
const CUSTOM_HERO_IMAGE = "";

function getCleanExcerpt(post: any, maxLength = 135): string {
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

function pickRealImage(
  posts: HomePostItem[],
  pattern: RegExp,
  fallbackIndex: number
): string {
  const withImg = posts.filter((p) => Boolean(p.coverImage));
  if (withImg.length === 0) return "";
  const match = withImg.find((p) =>
    pattern.test(`${p.title} ${p.category} ${p.slug}`.toLowerCase())
  );
  if (match) return match.coverImage;
  return withImg[fallbackIndex % withImg.length].coverImage;
}

export default async function HomePage() {
  const [blogSnap, reviewsSnap, toolsSnap] = await Promise.all([
    getDocs(query(collection(db, "blog"))),
    getDocs(query(collection(db, "reviews"))),
    getDocs(query(collection(db, "tools"))),
  ]);

  const getTime = (p: any) =>
    new Date(p.updatedAt || p.createdAt || p._createdAt || 0).getTime();

  const rawPosts = [
    ...blogSnap.docs.map((doc) => ({ id: doc.id, ...(doc.data() as any) })),
    ...reviewsSnap.docs.map((doc) => ({ id: doc.id, ...(doc.data() as any) })),
  ]
    .filter((post) => post.status === "published" || !post.status)
    .sort((a, b) => getTime(b) - getTime(a));

  const allPosts: HomePostItem[] = rawPosts.map((p) => ({
    id: p.id,
    slug: p.slug || p.id,
    title: p.title || "Untitled Guide",
    category: p.category || "Build Guide",
    excerpt: getCleanExcerpt(p, 135),
    coverImage: p.coverImage || "",
  }));

  const toolImages = toolsSnap.docs
    .map((doc) => (doc.data() as any)?.image)
    .filter(Boolean) as string[];

  // Smartly assign real miniature photos from your Firestore content
  const heroImage =
    CUSTOM_HERO_IMAGE ||
    pickRealImage(allPosts, /book[\s-]?nook|rolife|magic|sunshine/, 0);

  const journeyCards = [
    {
      title: "Choose",
      desc: "Find the right kit for your style, shelf space, and skill level.",
      cta: "Compare kits",
      href: "/reviews",
      image: pickRealImage(allPosts, /cutebee|rolife|compare|beginner/, 0),
    },
    {
      title: "Build",
      desc: "Step-by-step guidance, safe glues, and techniques for cleaner assembly.",
      cta: "Build better",
      href: "/blog/best-glue-for-miniatures-guide",
      image: pickRealImage(allPosts, /glue|tool|nipper|rotary|dremel/, 1),
    },
    {
      title: "Rescue",
      desc: "Practical fixes for snapped tabs, fogged windows, and dead LEDs.",
      cta: "Fix your kit",
      href: "/tools/troubleshooting-assistant",
      image: pickRealImage(allPosts, /light|troubleshoot|repair|fix/, 2),
    },
    {
      title: "Display",
      desc: "Ideas and protection tips to showcase your finished builds at their best.",
      cta: "Showcase your build",
      href: "/blog",
      image: pickRealImage(allPosts, /display|case|book[\s-]?nook|sunshine/, 3),
    },
  ];

  const categoryCards = [
    {
      title: "Book Nooks",
      desc: "Immersive, space-saving illuminated dioramas for your bookshelf.",
      cta: "Explore book nooks",
      href: "/reviews?cat=book-nooks",
      image: pickRealImage(allPosts, /book[\s-]?nook|nooktales|rolife/, 0),
    },
    {
      title: "Miniature Houses",
      desc: "Detailed wooden rooms, greenhouses, and dollhouses full of character.",
      cta: "Explore miniature houses",
      href: "/reviews?cat=dollhouses",
      image: pickRealImage(allPosts, /dollhouse|greenhouse|greenleaf|house/, 1),
    },
    {
      title: "3D Wooden Puzzles",
      desc: "Clever mechanical and architectural kits with satisfying precision fit.",
      cta: "Explore wooden puzzles",
      href: "/blog",
      image: pickRealImage(allPosts, /rokr|rowood|robotime|puzzle/, 2),
    },
    {
      title: "Metal Models",
      desc: "Intricate steel and brass kits for a striking, collectible finish.",
      cta: "Explore metal models",
      href: "/reviews?cat=metal-models",
      image: pickRealImage(allPosts, /piececool|metal[\s-]?earth|metal/, 3),
    },
  ];

  const workbenchImage =
    toolImages[0] ||
    pickRealImage(allPosts, /nipper|dremel|magnifying|glue|tool/, 4);

  return (
    <div className="bg-[#FAF6EE] text-[#132238] font-sans">
      {/* 1. DARK MIDNIGHT NAVY HERO */}
      <section className="relative bg-[#0B1526] text-white overflow-hidden">
        {/* Background Miniature Image with Smooth Left-to-Right Fade */}
        {heroImage && (
          <div className="absolute inset-0">
            <img
              src={heroImage}
              alt="Illuminated DIY miniature book nook build"
              className="w-full h-full object-cover object-center opacity-55"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, #0B1526 0%, rgba(11,21,38,0.92) 44%, rgba(11,21,38,0.52) 74%, rgba(11,21,38,0.28) 100%)",
              }}
            />
          </div>
        )}

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-5">
              <p className="font-serif italic text-base sm:text-lg text-[#F4E8CC]">
                Step into a World of Creativity
              </p>

              <h1 className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.06] tracking-tight">
                <span className="block text-white">Miniature Kits</span>
                <span className="block text-[#F2C12E]">&amp; Build Guides</span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-200 font-medium max-w-xl">
                DIY Miniature Craft Kits, Book Nooks &amp; Honest Build Guides
                for Hobbyists, Crafters, and Dreamers.
              </p>

              <ul className="space-y-2.5 pt-1 text-sm sm:text-base text-slate-100">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2
                    size={18}
                    className="text-[#F2C12E] shrink-0"
                  />
                  <span>Honest Hands-On Kit Reviews &amp; Brand Comparisons</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2
                    size={18}
                    className="text-[#F2C12E] shrink-0"
                  />
                  <span>Essential Craft Tools, Safe Glues &amp; Free Calculators</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2
                    size={18}
                    className="text-[#F2C12E] shrink-0"
                  />
                  <span>Easy-to-Follow Tutorials &amp; Kit Rescue Advice</span>
                </li>
              </ul>

              <div className="flex flex-wrap items-center gap-3.5 pt-3">
                <Link
                  href="/reviews"
                  className="inline-flex items-center gap-2 bg-[#F2C12E] hover:bg-[#e3b220] text-[#0B1526] font-extrabold text-sm sm:text-base px-7 py-3.5 rounded-full shadow-lg transition"
                >
                  Find Your Next Kit <ArrowRight size={17} />
                </Link>
                <a
                  href="#workbench-calculators"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm sm:text-base px-6 py-3.5 rounded-full transition"
                >
                  Try Free Calculators
                </a>
              </div>
            </div>

            {/* Tilted Walnut Plaque (Matches Screenshot Style) */}
            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="inline-block bg-[#5C3A21]/95 border-2 border-[#8C5E35] px-6 py-4 rounded-lg shadow-2xl -rotate-2">
                <p className="font-serif italic text-lg sm:text-xl text-[#FAF6EE] leading-snug text-center">
                  Small Creations...
                  <br />
                  Big Happiness!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SUBTLE TAGLINE & DISCLOSURE STRIP */}
      <div className="bg-[#F3EBDC] border-b border-[#D9CEB8] py-3.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#374151]">
          <p className="font-serif font-semibold text-[#132238]">
            Practical buying guides &bull; Build tutorials &bull; Repair advice
            &bull; Free workbench tools
          </p>
          <p className="text-xs text-[#4B5563]">
            Independent reviews—we may earn a commission from links.{" "}
            <Link
              href="/how-we-test"
              className="font-bold text-[#132238] underline hover:text-[#8C6A1E]"
            >
              How we test &rsaquo;
            </Link>
          </p>
        </div>
      </div>

      {/* 2. JOURNEY SECTION: CHOOSE, BUILD, RESCUE, DISPLAY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#132238] mb-7 tracking-tight">
          Where are you in your miniature journey?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {journeyCards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group bg-white rounded-2xl overflow-hidden border border-[#D9CEB8] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col"
            >
              <div className="aspect-[16/10] bg-[#F3EBDC] overflow-hidden">
                {card.image && (
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}
              </div>
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="font-serif font-bold text-xl text-[#132238] mb-1.5">
                  {card.title}
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed mb-4 flex-grow">
                  {card.desc}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-extrabold text-[#1E4D3B] underline decoration-[#1E4D3B]/40 underline-offset-4 group-hover:text-[#132238]">
                  {card.cta} &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FIND YOUR NEXT MINIATURE (CATEGORY GRID) */}
      <section className="bg-[#F3EBDC]/60 border-y border-[#D9CEB8] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#132238] tracking-tight">
              Find your next miniature
            </h2>
            <Link
              href="/reviews"
              className="text-sm font-bold text-[#132238] hover:text-[#8C6A1E] underline"
            >
              View all reviews &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categoryCards.map((cat) => (
              <Link
                key={cat.title}
                href={cat.href}
                className="group bg-white rounded-2xl overflow-hidden border border-[#D9CEB8] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col"
              >
                <div className="aspect-[16/10] bg-[#FAF6EE] overflow-hidden">
                  {cat.image && (
                    <img
                      src={cat.image}
                      alt={cat.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="font-serif font-bold text-xl text-[#132238] mb-1.5">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed mb-4 flex-grow">
                    {cat.desc}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-extrabold text-[#1E4D3B] underline decoration-[#1E4D3B]/40 underline-offset-4 group-hover:text-[#132238]">
                    {cat.cta} &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE WORKBENCH CALCULATORS (INLINE ON HOMEPAGE) */}
      <section
        id="workbench-calculators"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14"
      >
        <div className="mb-7">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#8C6A1E] mb-1">
            Free Interactive Builder Tools
          </p>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#132238] tracking-tight">
            Workbench Calculators &amp; Helpers
          </h2>
          <p className="text-sm sm:text-base text-[#4B5563] mt-1.5 max-w-2xl">
            Convert miniature scales, match safe non-fogging adhesives, or
            diagnose broken tabs and dead LEDs right from your desk.
          </p>
        </div>

        <HomeWorkbenchTabs />
      </section>

      {/* 5. POPULAR GUIDES & REVIEWS (FILTERABLE LIVE FROM FIRESTORE) */}
      <section className="bg-[#F3EBDC]/60 border-t border-[#D9CEB8] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#8C6A1E] mb-1">
                Hands-On Articles
              </p>
              <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#132238] tracking-tight">
                Popular guides &amp; reviews
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-sm font-bold text-[#132238] hover:text-[#8C6A1E] underline"
            >
              Browse all articles &rarr;
            </Link>
          </div>

          <HomeGuidesGrid posts={allPosts} />
        </div>
      </section>

      {/* 6. RESCUE HANDBOOK ($12) FULL-WIDTH FEATURE BANNER */}
      <section className="bg-[#132238] text-white border-y-2 border-[#C59B43] py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Hardcover Book Visual */}
            <div className="md:col-span-5 flex justify-center">
              <div className="w-56 sm:w-64 aspect-[3/4] rounded-r-xl rounded-l-sm bg-gradient-to-br from-[#1b304f] to-[#0B1526] border-2 border-[#C59B43] shadow-2xl p-6 flex flex-col justify-between relative">
                <div className="absolute left-0 top-0 bottom-0 w-3 bg-[#C59B43]/30 border-r border-[#C59B43]/50" />
                <div className="pl-2">
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#C59B43]">
                    Crafts&amp;Kits Workshop Manual
                  </p>
                  <h3 className="font-serif font-bold text-2xl text-[#F4E8CC] leading-tight mt-3">
                    The Miniature Maker&apos;s Rescue Handbook
                  </h3>
                </div>
                <div className="pl-2 border-t border-[#C59B43]/40 pt-3 flex items-center justify-between text-xs text-slate-300">
                  <span>25 Illustrated Fixes</span>
                  <BookOpen size={16} className="text-[#C59B43]" />
                </div>
              </div>
            </div>

            {/* Copy & CTA */}
            <div className="md:col-span-7 space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#C59B43]">
                Illustrated v2 &bull; Instant PDF Download
              </p>
              <h2 className="font-serif font-bold text-3xl sm:text-4xl leading-tight">
                One broken piece shouldn&apos;t ruin your build.
              </h2>
              <p className="text-base text-slate-200 leading-relaxed max-w-xl">
                Keep 25 practical workshop fixes right beside your cutting
                mat—covering snapped snap-fit tabs, fogged acrylic windows,
                scale math charts, warped MDF, and dead LED circuits.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/handbook"
                  className="inline-flex items-center gap-2 bg-[#C59B43] hover:bg-[#d6ad54] text-[#132238] font-extrabold text-sm sm:text-base px-7 py-3.5 rounded-xl transition shadow-md"
                >
                  Get the handbook — $12 <ArrowRight size={17} />
                </Link>
                <span className="text-xs text-slate-300">
                  Instant PDF download &bull; Written by Rashy Michaels
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FREE PRE-BUILD CHECKLIST & NEWSLETTER SUBSCRIBE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <HomeChecklistSubscribe />
      </section>

      {/* 8. EQUIP YOUR WORKBENCH & FIND DEALS SPLIT STRIP */}
      <section className="bg-[#F3EBDC]/70 border-t border-[#D9CEB8] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#8C6A1E]">
                <Wrench size={14} /> Essential Gear
              </div>
              <h2 className="font-serif font-bold text-2xl text-[#132238]">
                Equip your workbench
              </h2>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                The tweezers, #11 knives, flush nippers, and safe glues we
                actually use for cleaner cuts and stronger joins.
              </p>
              <div className="pt-1">
                <Link
                  href="/toolkit"
                  className="inline-flex items-center gap-2 bg-[#C59B43] hover:bg-[#b58c36] text-[#132238] font-extrabold text-sm px-5 py-2.5 rounded-lg transition"
                >
                  Explore the toolkit &rarr;
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#D9CEB8] bg-white shadow-sm">
                {workbenchImage && (
                  <img
                    src={workbenchImage}
                    alt="Miniature workbench tools and supplies"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            </div>

            <div className="lg:col-span-4 space-y-3 lg:border-l lg:border-[#D9CEB8] lg:pl-8">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#1E4D3B]">
                <Tag size={14} /> 2027 Offers
              </div>
              <h2 className="font-serif font-bold text-2xl text-[#132238]">
                Find miniature kit deals
              </h2>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Hand-picked 2027 offers on popular Rolife, Cutebee, and
                workbench supplies from trusted partners.
              </p>
              <div className="pt-1">
                <Link
                  href="/deals"
                  className="inline-flex items-center gap-2 bg-[#1E4D3B] hover:bg-[#163a2c] text-white font-extrabold text-sm px-5 py-2.5 rounded-lg transition"
                >
                  Browse deals &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
