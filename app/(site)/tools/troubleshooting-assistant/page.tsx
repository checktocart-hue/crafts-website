import type { Metadata } from "next";
import Link from "next/link";
import TroubleshootingAssistant from "@/components/TroubleshootingAssistant";

export const metadata: Metadata = {
  title:
    "Miniature Troubleshooting Assistant: Fix Broken Tabs, LEDs & Fogged Windows | CraftsAndKits",
  description:
    "Free interactive repair assistant for DIY book nooks, miniature dollhouses, and 3D metal models. Diagnose dead LED lights, snapped wood tabs, warped MDF, and glue mistakes.",
  alternates: {
    canonical: "https://www.craftsandkits.com/tools/troubleshooting-assistant",
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "CraftsAndKits Miniature Troubleshooting Assistant",
      url: "https://www.craftsandkits.com/tools/troubleshooting-assistant",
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
          name: "How do you fix a snapped tab on a wooden book nook kit?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Dry-fit the panels first, then either reattach the tab with thick PVA tacky glue or glue a small L-shaped reinforcement brace cut from leftover scrap wood fret behind the hidden interior corner.",
          },
        },
        {
          "@type": "Question",
          name: "Why won't my miniature house LED lights turn on?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The three most common causes are reversed wire polarity (+ and - swapped), weak batteries, or a loose wire twist inside the battery box. Always test LEDs before gluing walls closed.",
          },
        },
        {
          "@type": "Question",
          name: "Can you save a miniature acrylic window fogged by superglue?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Light haze on thick acrylic can sometimes be buffed with plastic polish, but thin acetate sheets are usually easier to replace by tracing the window onto clear food-packaging plastic and gluing it with non-fogging canopy glue.",
          },
        },
      ],
    },
  ],
};

export default function TroubleshootingAssistantPage() {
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
        /{" "}
        <span className="text-gray-900 font-semibold">
          Troubleshooting Assistant
        </span>
      </nav>

      {/* INTRO */}
      <header className="mb-8">
        <p className="text-xs font-extrabold uppercase tracking-widest text-blue-700 mb-2">
          Free Builder Tool · Updated for 2027
        </p>
        <h1 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 tracking-tight mb-4">
          Miniature Troubleshooting Assistant
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          Snapped a tight wooden tab, wired an LED strip that refuses to light,
          or fogged a clear window pane? Pick your symptom below for a calm,
          step-by-step workbench rescue plan before you give up on the kit.
        </p>
      </header>

      {/* INTERACTIVE ASSISTANT */}
      <section className="mb-14">
        <TroubleshootingAssistant />
      </section>

      {/* EDITORIAL & SEO UTILITY CONTENT */}
      <article className="space-y-10 leading-relaxed">
        <section>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-3">
            The 4 Golden Rules of Saving a Damaged Miniature Kit
          </h2>
          <ul className="list-disc pl-6 space-y-2.5 text-gray-700">
            <li>
              <strong>Pause before reaching for superglue:</strong> Most
              permanent kit ruin happens in the 30 seconds after a break when
              builders flood thin MDF or clear plastic with runny cyanoacrylate.
              Thick PVA tacky glue or clear B-7000 is almost always safer.
            </li>
            <li>
              <strong>Keep your leftover wood frets until the end:</strong>{" "}
              Those empty laser-cut sheets are free matching thickness material
              for hidden corner braces, shims, and replacement brackets.
            </li>
            <li>
              <strong>Sand tight tabs—never force them:</strong> Three light
              passes with 400-grit sandpaper take five seconds and prevent 90%
              of broken walls on Rolife, Cutebee, and budget book nooks.
            </li>
            <li>
              <strong>Test every LED circuit twice:</strong> Test once straight
              out of the bag and a second time right before closing the roof or
              back panel.
            </li>
          </ul>
        </section>

        {/* HANDBOOK & CHECKLIST CTA */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          <div className="bg-[#132238] border-2 border-[#C59B43] text-white rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#C59B43] mb-2">
                Illustrated Workshop Manual · $12
              </p>
              <h3 className="text-xl font-serif font-bold mb-2">
                The Miniature Maker&apos;s Rescue Handbook
              </h3>
              <p className="text-sm text-slate-200 mb-4">
                Keep all 25 illustrated fixes right beside your cutting mat—from
                rewiring dead LED strips and rebuilding snapped arches to
                printable glue and scale charts.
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
                Prevent most of these headaches before you punch out a single
                part with our free 1-page printable checklist.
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
            More Free Tools &amp; Repair Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-semibold">
            <Link
              href="/tools/adhesive-selector"
              className="p-3.5 rounded-lg border border-gray-200 hover:border-gray-900 transition"
            >
              Miniature Adhesive Selector &rarr;
            </Link>
            <Link
              href="/tools/scale-calculator"
              className="p-3.5 rounded-lg border border-gray-200 hover:border-gray-900 transition"
            >
              Miniature Scale Calculator (1:12, 1:20, 1:24) &rarr;
            </Link>
            <Link
              href="/blog/miniature-lights-troubleshooting-guide"
              className="p-3.5 rounded-lg border border-gray-200 hover:border-gray-900 transition"
            >
              Miniature Lights Troubleshooting Guide &rarr;
            </Link>
            <Link
              href="/blog/best-glue-for-miniatures-guide"
              className="p-3.5 rounded-lg border border-gray-200 hover:border-gray-900 transition"
            >
              Best Glue for Miniature House Kits &rarr;
            </Link>
          </div>
        </section>
      </article>
    </main>
  );
}