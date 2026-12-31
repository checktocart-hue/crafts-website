import type { Metadata } from "next";
import Link from "next/link";
import {
  ExternalLink,
  ShieldCheck,
  Wrench,
  Star,
  Sparkles,
  Ruler,
  Droplets,
  LifeBuoy,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Essential Builder's Toolkit & Free Miniature Tools | CraftsAndKits",
  description:
    "Free miniature scale calculator, adhesive selector, troubleshooting assistant, and vetted precision tools for building book nooks, dollhouses, and 3D metal models.",
  alternates: {
    canonical: "https://www.craftsandkits.com/tools",
  },
};

type GearItem = {
  id: string;
  name: string;
  description: string;
  merchant: string;
  url: string;
  guideUrl: string;
  image: string;
  category: string;
  badge?: string;
};

function isValidAffiliateUrl(url?: string): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed === "#") return false;
  if (
    /YOUR_AFFILIATE_LINK_HERE|YOUR-TAG-20|YOUR_TAG|link\.amazon/i.test(trimmed)
  ) {
    return false;
  }
  return /^https?:\/\//i.test(trimmed);
}

// Replace each `url` with your real Amazon Associates / amzn.to link.
// Until a real URL is pasted, the button safely routes to `guideUrl` instead of a 404.
const gearList: GearItem[] = [
  {
    id: "g1",
    name: "Precision Hobby Knife Set & Extra Blades",
    description:
      "Sharp #11 steel blades for clean cuts on laser-cut wood tabs, cardstock, and tiny decals without splintering or tearing.",
    merchant: "Amazon",
    url: "YOUR_AFFILIATE_LINK_HERE",
    guideUrl: "/toolkit",
    image:
      "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=800&q=80",
    category: "Cutting & Trimming",
    badge: "Must-Have",
  },
  {
    id: "g2",
    name: "Anti-Static Fine Tweezers (ESD-15)",
    description:
      "Fine-tip angled tweezers essential for bending microscopic 3D metal model tabs and placing tiny miniature furniture pieces.",
    merchant: "Amazon",
    url: "YOUR_AFFILIATE_LINK_HERE",
    guideUrl: "/toolkit",
    image:
      "https://images.unsplash.com/photo-1584065796245-8178a946b539?auto=format&fit=crop&w=800&q=80",
    category: "Precision Assembly",
    badge: "Top Pick",
  },
  {
    id: "g3",
    name: "Quick-Dry Clear Craft Glue",
    description:
      "Fast-tacking, non-fogging adhesive that dries crystal clear without warping thin MDF walls or wrinkling miniature wallpaper.",
    merchant: "Amazon",
    url: "YOUR_AFFILIATE_LINK_HERE",
    guideUrl: "/blog/best-glue-for-miniatures-guide",
    image:
      "https://images.unsplash.com/photo-1587582423116-ec07293f0395?auto=format&fit=crop&w=800&q=80",
    category: "Adhesives",
    badge: "Essential",
  },
];

export default function ToolsShopPage() {
  return (
    <div className="bg-stone-50 min-h-screen pb-20 font-sans">
      {/* 1. HERO HEADER */}
      <section className="bg-white border-b border-stone-200 py-14 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FAF6EE] text-[#132238] border border-[#C59B43] rounded-2xl mb-1 shadow-sm">
            <Wrench size={30} />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 tracking-tight">
            Miniature Builder&apos;s Tools &amp; Calculators
          </h1>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Use our free interactive workbench utilities, or upgrade from flimsy
            kit-included tools to gear that prevents snapped tabs, fogged
            windows, and hand fatigue.
          </p>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-4 pt-2 text-xs font-bold text-gray-600 uppercase tracking-wider">
            <Link
              href="/how-we-test"
              className="flex items-center gap-2 bg-stone-100 hover:bg-stone-200 px-4 py-2 rounded-full border border-stone-200 transition"
            >
              <ShieldCheck size={16} className="text-emerald-700" />{" "}
              Independently Vetted
            </Link>
            <span className="flex items-center gap-2 bg-stone-100 px-4 py-2 rounded-full border border-stone-200">
              <Star size={16} className="text-amber-500" /> Beginner Friendly
            </span>
          </div>

          <p className="text-xs text-gray-500 pt-1">
            Affiliate disclosure: We may earn a small commission when you buy
            through our links at no extra cost to you.{" "}
            <Link href="/how-we-test" className="underline hover:text-gray-900">
              See how we test
            </Link>
            .
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 pt-12 space-y-16">
        {/* 2. FREE INTERACTIVE BUILDER TOOLS (ALL 3 TOOLS) */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest text-blue-700 mb-1">
                Free Workbench Utilities
              </p>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">
                Interactive Builder Tools
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* TOOL 1: SCALE CALCULATOR */}
            <Link
              href="/tools/scale-calculator"
              className="group p-6 rounded-2xl border-2 border-[#D9CEB8] bg-[#FAF6EE]/70 hover:border-[#132238] hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#132238] bg-[#F4E8CC] px-3 py-1 rounded-full mb-3">
                  <Ruler size={14} /> Free Calculator
                </div>
                <h3 className="text-xl font-bold text-[#132238] group-hover:text-blue-700 transition mb-2">
                  Miniature Scale Calculator
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Convert real-world dimensions into 1:12, 1:20, 1:24, 1:48, or
                  custom scales in mm, cm, and inches—or reverse-check props on
                  your desk.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#132238] group-hover:text-blue-700">
                Open Scale Calculator <ArrowRight size={16} />
              </span>
            </Link>

            {/* TOOL 2: ADHESIVE SELECTOR */}
            <Link
              href="/tools/adhesive-selector"
              className="group p-6 rounded-2xl border-2 border-[#D9CEB8] bg-[#FAF6EE]/70 hover:border-[#132238] hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-900 bg-emerald-100 px-3 py-1 rounded-full mb-3">
                  <Droplets size={14} /> Free Selector
                </div>
                <h3 className="text-xl font-bold text-[#132238] group-hover:text-emerald-800 transition mb-2">
                  Miniature Adhesive Selector
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Match any two surfaces—MDF wood, paper, clear acrylic windows,
                  plastic, or LED wires—to the safest non-fogging glue and dry
                  times.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#132238] group-hover:text-emerald-800">
                Open Adhesive Selector <ArrowRight size={16} />
              </span>
            </Link>

            {/* TOOL 3: TROUBLESHOOTING ASSISTANT */}
            <Link
              href="/tools/troubleshooting-assistant"
              className="group p-6 rounded-2xl border-2 border-[#D9CEB8] bg-[#FAF6EE]/70 hover:border-[#132238] hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-900 bg-amber-100 px-3 py-1 rounded-full mb-3">
                  <LifeBuoy size={14} /> Free Assistant
                </div>
                <h3 className="text-xl font-bold text-[#132238] group-hover:text-amber-800 transition mb-2">
                  Troubleshooting Assistant
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Diagnose dead LED lights, snapped wood tabs, fogged windows,
                  warped MDF, and loose 3D metal joints with calm step-by-step
                  fixes.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#132238] group-hover:text-amber-800">
                Open Repair Assistant <ArrowRight size={16} />
              </span>
            </Link>
          </div>
        </section>

        {/* 3. CURATED ESSENTIAL GEAR GRID */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-700 mb-1">
                Workbench Essentials
              </p>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">
                Recommended Precision Gear
              </h2>
            </div>
            <Link
              href="/toolkit"
              className="text-sm font-bold text-gray-700 hover:text-gray-900 underline"
            >
              View Full 9-Piece Starter Toolkit &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {gearList.map((item) => {
              const hasLiveAffiliate = isValidAffiliateUrl(item.url);

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group"
                >
                  {/* Image & Category Tag */}
                  <div className="relative h-64 w-full bg-stone-100 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-800 shadow-sm">
                        {item.category}
                      </span>
                      {item.badge && (
                        <span className="bg-[#132238] text-[#F4E8CC] px-3 py-1 rounded-full text-xs font-bold shadow-sm flex items-center gap-1">
                          <Sparkles size={12} className="text-[#C59B43]" />{" "}
                          {item.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 leading-snug group-hover:text-blue-700 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-6 flex-grow leading-relaxed font-normal">
                      {item.description}
                    </p>

                    {/* Safe CTA: Live Affiliate Link OR Internal Guide Fallback */}
                    <div className="pt-4 border-t border-stone-100 mt-auto">
                      {hasLiveAffiliate ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="sponsored noopener"
                          className="w-full inline-flex items-center justify-center gap-2 bg-gray-900 text-white px-6 py-3.5 rounded-2xl text-sm font-bold hover:bg-emerald-700 transition-all shadow-sm"
                        >
                          Check Price on {item.merchant}{" "}
                          <ExternalLink size={16} />
                        </a>
                      ) : (
                        <Link
                          href={item.guideUrl}
                          className="w-full inline-flex items-center justify-center gap-2 bg-gray-900 text-white px-6 py-3.5 rounded-2xl text-sm font-bold hover:bg-blue-700 transition-all shadow-sm"
                        >
                          View Recommended Picks <ArrowRight size={16} />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. FREE CHECKLIST & RESCUE HANDBOOK CTA */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-amber-50/80 border border-amber-300 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-amber-800 mb-2">
                100% Free Printable
              </p>
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-2">
                Miniature Pre-Build Checklist
              </h2>
              <p className="text-sm text-gray-700 mb-5 leading-relaxed">
                Print our 1-page workbench sheet to test LEDs, organize tiny
                parts, and prep safe glue before punching out your first sheet.
              </p>
            </div>
            <Link
              href="/free-checklist"
              className="inline-block text-center bg-gray-900 hover:bg-black text-white font-bold text-sm px-5 py-3 rounded-xl transition"
            >
              Get Free Printable Checklist &rarr;
            </Link>
          </div>

          <div className="bg-[#132238] border-2 border-[#C59B43] text-white rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#C59B43] mb-2">
                Illustrated Workshop Manual · $12
              </p>
              <h2 className="text-2xl font-serif font-bold mb-2">
                The Miniature Maker&apos;s Rescue Handbook
              </h2>
              <p className="text-sm text-slate-200 mb-5 leading-relaxed">
                25 step-by-step fixes for snapped tabs, fogged acrylic windows,
                scale math, and dead LED lighting circuits.
              </p>
            </div>
            <Link
              href="/handbook"
              className="inline-block text-center bg-[#C59B43] hover:bg-[#d6ad54] text-[#132238] font-extrabold text-sm px-5 py-3 rounded-xl transition"
            >
              Look Inside the Handbook ($12) &rarr;
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
