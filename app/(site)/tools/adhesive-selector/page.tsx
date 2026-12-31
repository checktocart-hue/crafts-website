import type { Metadata } from "next";
import Link from "next/link";
import AdhesiveSelector from "@/components/AdhesiveSelector";

export const metadata: Metadata = {
  title:
    "Miniature Adhesive Selector: Best Glue for Book Nooks & Dollhouses | CraftsAndKits",
  description:
    "Find the safest glue for miniature house kits, book nooks, MDF wood, wallpaper, plastic props, and clear acrylic windows without warping wood or fogging plastic.",
  alternates: {
    canonical: "https://www.craftsandkits.com/tools/adhesive-selector",
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "CraftsAndKits Miniature Adhesive Selector",
      url: "https://www.craftsandkits.com/tools/adhesive-selector",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "All",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      author: {
        "@type": "Person",
        name: "Rashy Michaels",
        url: "https://www.craftsandkits.com/about",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is the best all-around glue for miniature house kits?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A thick PVA tacky glue like Aleene's Original Tacky Glue or Bearly Art Precision Craft Glue handles 85% of wood and paper miniature assembly cleanly without warping MDF.",
          },
        },
        {
          "@type": "Question",
          name: "Why did superglue turn my miniature windows cloudy?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Cyanoacrylate (superglue) releases vapors as it cures that react with moisture and leave a permanent white haze on clear acrylic and acetate sheets. Use a non-fogging canopy glue or clear PVA instead.",
          },
        },
        {
          "@type": "Question",
          name: "Should I use the mystery glue tube that comes in DIY kits?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most experienced builders skip the unbranded tube included in budget kits because it is often overly runny, stringy, or slow to grab. A dedicated tacky PVA glue plus a fine-tip clear gel adhesive gives much cleaner results.",
          },
        },
      ],
    },
  ],
};

export default function AdhesiveSelectorPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12 font-sans text-gray-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      {/* BREADCRUMB */}
      <nav aria-label="Breadcrumb" className="text-xs text-gray-500 mb-4">
        <Link href="/" className="hover:underline">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/tools" className="hover:underline">
          Tools
        </Link>{" "}
        / <span className="text-gray-900 font-semibold">Adhesive Selector</span>
      </nav>

      {/* INTRO */}
      <header className="mb-8">
        <p className="text-xs font-extrabold uppercase tracking-widest text-blue-700 mb-2">
          Free Builder Tool · Updated for 2027
        </p>
        <h1 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 tracking-tight mb-4">
          Miniature Adhesive Selector
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          Using the wrong glue is the fastest way to fog clear windows, warp
          thin MDF walls, or ripple printed wallpaper. Pick the two surfaces you
          are bonding below to get the safest adhesive category and dry-time
          tips.
        </p>
      </header>

      {/* INTERACTIVE TOOL */}
      <section className="mb-14">
        <AdhesiveSelector />
      </section>

      {/* EDITORIAL & SEO UTILITY CONTENT */}
      <article className="space-y-10 leading-relaxed">
        <section>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-3">
            The 3-Glue Miniature Workbench Cheat Sheet
          </h2>
          <p className="text-gray-700 mb-4">
            You do not need ten different bottles on your desk. Almost every
            Rolife, Cutebee, Hands Craft, and wooden dollhouse build can be
            completed cleanly with just three adhesives:
          </p>

          <div className="overflow-x-auto border border-gray-200 rounded-xl">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-700 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3">Glue Type</th>
                  <th className="px-4 py-3">Best Surfaces</th>
                  <th className="px-4 py-3">Safe on Clear Windows?</th>
                  <th className="px-4 py-3">Watch Out For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="px-4 py-3 font-bold text-gray-900">
                    Thick PVA Tacky Glue
                  </td>
                  <td className="px-4 py-3">MDF, basswood, paper, fabric</td>
                  <td className="px-4 py-3 text-emerald-700 font-semibold">
                    Yes (clear gel dries clear)
                  </td>
                  <td className="px-4 py-3">Weak bond on smooth metal/plastic</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-gray-900">
                    Clear Multi-Surface Gel (B-7000)
                  </td>
                  <td className="px-4 py-3">
                    Plastic props, metal fittings, LED wires
                  </td>
                  <td className="px-4 py-3 text-emerald-700 font-semibold">
                    Yes (if applied thinly)
                  </td>
                  <td className="px-4 py-3">
                    Stringy if squeezed too fast; work in ventilated room
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-gray-900">
                    Canopy / Crystal-Clear Craft Glue
                  </td>
                  <td className="px-4 py-3">
                    Clear acrylic, acetate dust covers, glass
                  </td>
                  <td className="px-4 py-3 text-emerald-700 font-semibold">
                    Best choice (zero fogging)
                  </td>
                  <td className="px-4 py-3">
                    Slower initial tack; hold or tape lightly while curing
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-gray-900">
                    Cyanoacrylate (Superglue)
                  </td>
                  <td className="px-4 py-3">
                    Emergency tiny metal/resin repairs only
                  </td>
                  <td className="px-4 py-3 text-rose-700 font-semibold">
                    No (permanently fogs plastic)
                  </td>
                  <td className="px-4 py-3">
                    Brittle joints, stains fabric, bonds fingers instantly
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* NATURAL HANDBOOK & CHECKLIST CTA */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          <div className="bg-[#132238] border-2 border-[#C59B43] text-white rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#C59B43] mb-2">
                Workshop Manual · $12
              </p>
              <h3 className="text-xl font-serif font-bold mb-2">
                Already Fogged a Window or Snapped a Tab?
              </h3>
              <p className="text-sm text-slate-200 mb-4">
                <strong>The Miniature Maker&apos;s Rescue Handbook</strong>{" "}
                includes 25 step-by-step repair guides for glue disasters,
                warped MDF, and dead LED strips.
              </p>
            </div>
            <Link
              href="/handbook"
              className="inline-block text-center bg-[#C59B43] hover:bg-[#d6ad54] text-[#132238] font-extrabold text-sm px-5 py-3 rounded-xl transition"
            >
              Look Inside the Handbook ($12) &rarr;
            </Link>
          </div>

          <div className="bg-amber-50/70 border border-amber-300 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-amber-800 mb-2">
                Free Printable Download
              </p>
              <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">
                Pre-Build Workbench Checklist
              </h3>
              <p className="text-sm text-gray-700 mb-4">
                Grab our free 1-page printable checklist so you test LEDs,
                dry-fit tight joints, and prep the right glue before punching
                out parts.
              </p>
            </div>
            <Link
              href="/free-checklist"
              className="inline-block text-center bg-gray-900 hover:bg-black text-white font-bold text-sm px-5 py-3 rounded-xl transition"
            >
              Get Free Checklist &rarr;
            </Link>
          </div>
        </section>

        {/* INTERNAL LINKS */}
        <section className="border-t border-gray-200 pt-8">
          <h2 className="text-xl font-serif font-bold text-gray-900 mb-4">
            Related Tools &amp; Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-semibold">
            <Link
              href="/blog/best-glue-for-miniatures-guide"
              className="p-3.5 rounded-lg border border-gray-200 hover:border-gray-900 transition"
            >
              Best Glue for Miniature House Kits (Full Guide) &rarr;
            </Link>
            <Link
              href="/tools/scale-calculator"
              className="p-3.5 rounded-lg border border-gray-200 hover:border-gray-900 transition"
            >
              Miniature Scale Calculator (1:12, 1:20, 1:24) &rarr;
            </Link>
            <Link
              href="/blog/5-best-diy-book-nook-kits-beginners"
              className="p-3.5 rounded-lg border border-gray-200 hover:border-gray-900 transition"
            >
              5 Best Beginner DIY Book Nook Kits &rarr;
            </Link>
            <Link
              href="/blog/miniature-lights-troubleshooting-guide"
              className="p-3.5 rounded-lg border border-gray-200 hover:border-gray-900 transition"
            >
              Miniature Lights Troubleshooting Guide &rarr;
            </Link>
          </div>
        </section>
      </article>
    </main>
  );
}