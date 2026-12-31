import type { Metadata } from "next";
import Link from "next/link";
import ScaleCalculator from "@/components/ScaleCalculator";

export const metadata: Metadata = {
  title: "Miniature Scale Calculator (1:12, 1:20, 1:24, 1:48) | CraftsAndKits",
  description:
    "Free dollhouse and book nook scale calculator. Convert real-world measurements into 1:6, 1:12, 1:20, 1:24, 1:48, or custom miniature scales in mm, cm, and inches.",
  alternates: {
    canonical: "https://www.craftsandkits.com/tools/scale-calculator",
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "CraftsAndKits Miniature Scale Calculator",
      url: "https://www.craftsandkits.com/tools/scale-calculator",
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
          name: "What scale are Rolife and Cutebee book nook kits?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most Rolife and Cutebee book nooks sit between 1:20 and 1:24 scale (roughly half-scale), while many Rolife miniature room boxes range from 1:16 to 1:24 depending on the series.",
          },
        },
        {
          "@type": "Question",
          name: "How do you calculate 1:24 miniature scale manually?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Divide the real-world measurement by 24. For example, a real 80-inch door divided by 24 equals 3.33 inches (84.7 mm) in 1:24 scale.",
          },
        },
        {
          "@type": "Question",
          name: "Can you mix 1:12 and 1:24 miniature furniture?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Usually no—1:12 furniture is twice as tall, wide, and deep as 1:24 furniture, making it look oversized in a half-scale dollhouse or book nook. Small decor like potted plants or books are easier to mix than chairs or doors.",
          },
        },
      ],
    },
  ],
};

export default function ScaleCalculatorPage() {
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
        / <span className="text-gray-900 font-semibold">Scale Calculator</span>
      </nav>

      {/* INTRO */}
      <header className="mb-8">
        <p className="text-xs font-extrabold uppercase tracking-widest text-blue-700 mb-2">
          Free Builder Tool · Updated for 2027
        </p>
        <h1 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 tracking-tight mb-4">
          Miniature Scale Calculator
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          Convert real-world furniture, doors, and room dimensions into{" "}
          <strong>1:12</strong>, <strong>1:20</strong>, <strong>1:24</strong>,{" "}
          <strong>1:48</strong>, or any custom miniature scale—or measure a
          tiny prop on your workbench to check what size it represents in real
          life.
        </p>
      </header>

      {/* INTERACTIVE TOOL */}
      <section className="mb-14">
        <ScaleCalculator />
      </section>

      {/* EDITORIAL & SEO UTILITY CONTENT */}
      <article className="space-y-10 leading-relaxed">
        <section>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-3">
            Quick Reference: Common Miniature Scales Explained
          </h2>
          <p className="text-gray-700 mb-4">
            A scale ratio like <strong>1:24</strong> means 1 unit on your
            miniature equals 24 units in the real world. If you are kitbashing a
            book nook, printing custom wallpaper, or buying aftermarket
            dollhouse furniture, matching the scale keeps doors, chairs, and
            accessories looking believable together.
          </p>

          <div className="overflow-x-auto border border-gray-200 rounded-xl">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-700 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3">Scale</th>
                  <th className="px-4 py-3">1 Real Foot Equals</th>
                  <th className="px-4 py-3">6 ft Adult Height</th>
                  <th className="px-4 py-3">Commonly Used For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="px-4 py-3 font-bold text-gray-900">1:6</td>
                  <td className="px-4 py-3">2 in (50.8 mm)</td>
                  <td className="px-4 py-3">12 in (30.5 cm)</td>
                  <td className="px-4 py-3">Fashion dolls, action figures</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-gray-900">1:12</td>
                  <td className="px-4 py-3">1 in (25.4 mm)</td>
                  <td className="px-4 py-3">6 in (15.2 cm)</td>
                  <td className="px-4 py-3">
                    Traditional collector dollhouses (Greenleaf, Real Good Toys)
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-gray-900">1:20</td>
                  <td className="px-4 py-3">0.6 in (15.2 mm)</td>
                  <td className="px-4 py-3">3.6 in (9.1 cm)</td>
                  <td className="px-4 py-3">
                    Many Rolife &amp; Cutebee DIY book nook street scenes
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-gray-900">1:24</td>
                  <td className="px-4 py-3">0.5 in (12.7 mm)</td>
                  <td className="px-4 py-3">3 in (7.6 cm)</td>
                  <td className="px-4 py-3">
                    Half-scale dollhouses, modern DIY miniature house kits
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-gray-900">1:48</td>
                  <td className="px-4 py-3">0.25 in (6.4 mm)</td>
                  <td className="px-4 py-3">1.5 in (3.8 cm)</td>
                  <td className="px-4 py-3">
                    Quarter-scale houses, O-scale model railroads
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-3">
            3 Scale Mistakes That Trip Up First-Time Builders
          </h2>
          <ul className="list-disc pl-6 space-y-2.5 text-gray-700">
            <li>
              <strong>Assuming all DIY kits are 1:12:</strong> Traditional
              wooden dollhouses are 1:12, but most modern snap-fit miniature
              kits from Rolife, Cutebee, and MiniCity are{" "}
              <strong>1:20 to 1:24</strong>. Always check the finished kit
              height before ordering extra chairs or lamps.
            </li>
            <li>
              <strong>Measuring in inches instead of millimeters:</strong> Once
              you work at 1:24 or 1:48, fractional inches get frustrating fast.
              Switch to <strong>millimeters (mm)</strong> on a metal ruler or
              digital caliper for cleaner scratch-built cuts.
            </li>
            <li>
              <strong>Forgetting wood thickness when kitbashing:</strong> Most
              book nook walls use 2.5 mm to 3 mm MDF. Subtract wall thickness
              before cutting custom interior floors or wallpaper panels.
            </li>
          </ul>
        </section>

        {/* NATURAL HANDBOOK & CHECKLIST CTA */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          <div className="bg-[#132238] border-2 border-[#C59B43] text-white rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#C59B43] mb-2">
                Workshop Manual · $12
              </p>
              <h3 className="text-xl font-serif font-bold mb-2">
                The Miniature Maker&apos;s Rescue Handbook
              </h3>
              <p className="text-sm text-slate-200 mb-4">
                Includes printable scale reference sheets plus 25 step-by-step
                fixes for snapped tabs, fogged windows, warped wood, and dead
                LED circuits.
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
                Keep our free 1-page checklist next to your cutting mat so you
                test LEDs, dry-fit tight tabs, and pick non-fogging glue before
                assembly.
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
            Related Builder Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-semibold">
            <Link
              href="/blog/5-best-diy-book-nook-kits-beginners"
              className="p-3.5 rounded-lg border border-gray-200 hover:border-gray-900 transition"
            >
              5 Best Beginner DIY Book Nook Kits &rarr;
            </Link>
            <Link
              href="/blog/best-glue-for-miniatures-guide"
              className="p-3.5 rounded-lg border border-gray-200 hover:border-gray-900 transition"
            >
              Best Glue for Miniature House Kits &rarr;
            </Link>
            <Link
              href="/blog/best-miniature-dollhouse-kits-adults"
              className="p-3.5 rounded-lg border border-gray-200 hover:border-gray-900 transition"
            >
              Best Detailed Miniature Dollhouse Kits for Adults &rarr;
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