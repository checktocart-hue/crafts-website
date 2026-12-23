import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How We Test and Review Miniature Kits | CraftsAndKits.com",
  description:
    "How CraftsAndKits.com tests, labels, researches, and reviews DIY miniature houses, book nooks, mechanical wooden kits, metal models, and hobby tools.",
  alternates: {
    canonical: "https://www.craftsandkits.com/how-we-test",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.craftsandkits.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "How We Test",
          item: "https://www.craftsandkits.com/how-we-test",
        },
      ],
    },
    {
      "@type": "Article",
      headline: "How We Test and Review Miniature Kits",
      dateModified: "2026-12-23",
      author: {
        "@type": "Person",
        name: "Rashy Michaels",
        url: "https://www.craftsandkits.com/about",
      },
      publisher: {
        "@type": "Organization",
        name: "CraftsAndKits.com",
        url: "https://www.craftsandkits.com/",
      },
    },
  ],
};

export default function HowWeTestPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="mx-auto max-w-3xl px-5 py-10 text-neutral-900">
        <nav className="mb-6 text-sm text-neutral-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span className="mx-2">›</span>
          <span className="text-neutral-800">How We Test</span>
        </nav>

        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            How We Test and Review Miniature Kits
          </h1>
          <p className="mt-2 text-sm text-neutral-600">
            By Rashy Michaels • Updated December 2026
          </p>
          <p className="mt-4 leading-7 text-neutral-700">
            CraftsAndKits.com covers DIY miniature houses, book nooks,
            mechanical wooden kits, metal models, and the tools that go with
            them. This page explains how the site decides what to say, where its
            facts come from, and how it handles the commercial side, so you can
            judge how much weight to give any recommendation here.
          </p>
        </header>

        <div className="space-y-6">
          <section
            id="labels"
            className="rounded-xl border border-neutral-200 bg-white p-6"
          >
            <h2 className="text-xl font-semibold">
              The Two Labels You'll See on Our Pages
            </h2>
            <p className="mt-2 text-neutral-700">
              Every kit we discuss in a guide or comparison carries one of two
              labels.
            </p>
            <ul className="mt-3 space-y-3 text-neutral-700">
              <li>
                <span className="mr-2 inline-block rounded bg-emerald-50 px-2 py-0.5 text-xs font-bold tracking-wide text-emerald-800">
                  BUILT
                </span>{" "}
                means I assembled the kit from start to finish. The notes under
                that label come from my own experience, including what annoyed
                me, and any build time marked “my build” is mine.
              </li>
              <li>
                <span className="mr-2 inline-block rounded bg-amber-50 px-2 py-0.5 text-xs font-bold tracking-wide text-amber-800">
                  RESEARCHED
                </span>{" "}
                means I haven't built it. The information comes from the
                maker's own pages or an authorized retailer, and I name the
                source. I don't give a verdict on a kit I haven't
                built, and I won't call it “best” or
                “easiest” on my own authority.
              </li>
            </ul>
            <p className="mt-3 text-neutral-700">
              This is why our guides sometimes list a kit and say little about
              it. It's better to say what we know than to pretend to know
              more.
            </p>
          </section>

          <section
            id="sources"
            className="rounded-xl border border-neutral-200 bg-white p-6"
          >
            <h2 className="text-xl font-semibold">Where Our Facts Come From</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-neutral-700">
              <li>
                Specifications (pieces, build time, size, age rating, power)
                come from the manufacturer's own product pages or
                comparison tables, or from authorized retailer listings. Where
                sources disagree, I say so and show the range.
              </li>
              <li>
                Build times are the maker's estimate unless the page says
                “my build.”
              </li>
              <li>
                Prices are snapshots from a named store at a certain time, never
                a live feed, because prices change daily and differ by country.
                For today's price, check the listing.
              </li>
              <li>
                Safety information comes from the manufacturer's labels and
                from official bodies such as the U.S. Consumer Product Safety
                Commission.
              </li>
              <li>
                We compare any sale price with the maker's own list price,
                because third-party sellers sometimes show an inflated
                “regular” price to make a discount look bigger.
              </li>
            </ul>
          </section>

          <section
            id="monetization"
            className="rounded-xl border border-neutral-200 bg-white p-6"
          >
            <h2 className="text-xl font-semibold">
              Free Kits, Affiliate Links and Our Own Products
            </h2>
            <p className="mt-2 text-neutral-700">
              I want you to know how this site earns money, because it affects
              what you read.
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-neutral-700">
              <li>
                <strong>Free kits.</strong> Robotime has sent me several kits to
                review free of charge, including the Rolife Caroling Cathedral,
                the Rolife Polaris Post, the Rolife Sunset Isle, and the ROKR
                Christmas Cuckoo Clock. Every review says so at the top. A free
                kit doesn't buy a verdict, and each review includes the
                drawbacks I found.
              </li>
              <li>
                <strong>Affiliate links.</strong> Some links on this site are
                affiliate links, including links through Amazon Associates and
                through an affiliate program for Robotime's Rolife brand.
                If you buy through one, the site may earn a commission at no
                extra cost to you. Affiliate links don't change which kits
                I recommend. For full details, see our{" "}
                <Link
                  href="/disclaimer"
                  className="text-emerald-800 underline"
                >
                  Affiliate Disclaimer
                </Link>
                .
              </li>
              <li>
                <strong>Our own product.</strong> I sell{" "}
                <em>The Miniature Maker's Rescue Handbook</em>. Pages that
                promote it say that it's my own product.
              </li>
              <li>
                <strong>Independence.</strong> CraftsAndKits.com is editorially
                independent and isn't owned by any kit manufacturer. Where
                a company has sent samples or supplied information, I say so.
              </li>
            </ul>
          </section>

          <section
            id="ai-tools"
            className="rounded-xl border border-neutral-200 bg-white p-6"
          >
            <h2 className="text-xl font-semibold">
              How We Use Research and AI Tools
            </h2>
            <p className="mt-2 leading-7 text-neutral-700">
              I use research and drafting tools, including AI assistants, to
              help organize information and draft some articles. Every article
              is reviewed and edited by me before it's published. Claims
              about what I built, how long it took, and what went wrong come
              from my own builds, not from a tool, and I check specifications
              against the maker's pages.
            </p>
          </section>

          <section
            id="corrections"
            className="rounded-xl border border-neutral-200 bg-white p-6"
          >
            <h2 className="text-xl font-semibold">How We Handle Corrections</h2>
            <p className="mt-2 text-neutral-700">
              Mistakes happen, and fixing them quickly matters more than
              pretending they didn't.
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-neutral-700">
              <li>
                If you spot an error, please{" "}
                <Link href="/contact" className="text-emerald-800 underline">
                  contact me
                </Link>{" "}
                and say which page and what you think is wrong.
              </li>
              <li>
                When I confirm a factual error, I correct the page and note the
                change in an “Update log” at the bottom of that
                page.
              </li>
              <li>
                Manufacturers sometimes revise a kit, and old reviews and
                listings can describe a previous version. I flag version
                differences when I find them, as with kits whose piece count and
                build time changed between releases.
              </li>
            </ul>
          </section>

          <section
            id="safety"
            className="rounded-xl border border-neutral-200 bg-white p-6"
          >
            <h2 className="text-xl font-semibold">Our Safety Approach</h2>
            <p className="mt-2 leading-7 text-neutral-700">
              Kits contain small parts, blades, adhesives, and batteries. Where
              it matters, our guides include safety notes and age ratings
              directly from product documentation, and I recommend always
              following the manufacturer's age rating and keeping small
              parts and button batteries away from children and pets.
            </p>
          </section>

          <section
            id="updates"
            className="rounded-xl border border-neutral-200 bg-white p-6"
          >
            <h2 className="text-xl font-semibold">How Often We Update</h2>
            <p className="mt-2 leading-7 text-neutral-700">
              Seasonal guides are refreshed each year, and kit comparisons are
              checked when a manufacturer changes a product or its pricing. Each
              page shows an “Updated” date, and I'd rather
              leave an old date on a page than change it without having checked
              the content.
            </p>
          </section>

          <section
            id="author"
            className="rounded-xl border border-neutral-200 bg-white p-6"
          >
            <h2 className="text-xl font-semibold">About the Author</h2>
            <p className="mt-2 leading-7 text-neutral-700">
              Rashy Michaels is the founder and editor of CraftsAndKits.com, an
              independent site covering DIY miniature houses, book nooks,
              mechanical puzzles, and hobby tools. Kits reviewed recently
              include the Rolife Caroling Cathedral, the ROKR Christmas Cuckoo
              Clock, the Rolife Polaris Post, and the Rolife Sunset Isle. Learn
              more on our{" "}
              <Link href="/about" className="text-emerald-800 underline">
                About page
              </Link>
              , reach out via our{" "}
              <Link href="/contact" className="text-emerald-800 underline">
                Contact page
              </Link>
              , and review our{" "}
              <Link href="/disclaimer" className="text-emerald-800 underline">
                Disclaimer
              </Link>
              ,{" "}
              <Link href="/privacy" className="text-emerald-800 underline">
                Privacy Policy
              </Link>
              , and{" "}
              <Link href="/terms" className="text-emerald-800 underline">
                Terms of Service
              </Link>
              .
            </p>
          </section>
        </div>
      </main>
    </>
  );
}
