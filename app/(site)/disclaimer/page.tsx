import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Affiliate Disclaimer | CraftsAndKits",
  description:
    "How CraftsAndKits earns revenue through affiliate links, review samples, and our own digital products.",
  alternates: {
    canonical: "https://www.craftsandkits.com/disclaimer",
  },
};

export default function DisclaimerPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">Affiliate Disclaimer</h1>

      <div className="prose prose-lg prose-gray max-w-none bg-yellow-50 p-8 rounded-2xl border border-yellow-100">
        <p className="font-bold text-yellow-900">
          Transparency is important to us.
        </p>
        <p>
          CraftsAndKits participates in affiliate marketing programs, which
          means we may earn a commission on qualifying purchases made through
          links to retailer websites, at no extra cost to you.
        </p>
      </div>

      <div className="prose prose-lg prose-gray max-w-none mt-8">
        <h3>Amazon Associates Program</h3>
        <p>
          CraftsAndKits is a participant in the Amazon Services LLC Associates
          Program, an affiliate advertising program designed to provide a means
          for sites to earn advertising fees by advertising and linking to
          Amazon.com. As an Amazon Associate, CraftsAndKits earns from
          qualifying purchases.
        </p>

        <h3>Brand Affiliate Programs &amp; Review Samples</h3>
        <p>
          We also participate in direct affiliate programs for select craft and
          miniature brands, including Robotime (Rolife / ROKR). Occasionally,
          manufacturers send us kits free of charge for hands-on testing. Every
          review of a complimentary kit discloses this clearly at the top of the
          article, and receiving a sample never guarantees a positive verdict.
        </p>

        <h3>Our Own Products</h3>
        <p>
          CraftsAndKits also publishes and sells digital resources, including{" "}
          <em>The Miniature Maker&apos;s Rescue Handbook</em>. Pages that
          feature our own products clearly identify them as ours.
        </p>

        <h3>How This Affects You</h3>
        <p>
          Using our links comes at <strong>no extra cost to you</strong>. Our
          reviews and buyer&apos;s guides remain editorially independent. To see
          how we separate hands-on builds from researched specifications, read
          our{" "}
          <Link href="/how-we-test" className="text-blue-600 hover:underline">
            How We Test and Review Miniature Kits
          </Link>{" "}
          page.
        </p>
      </div>
    </div>
  );
}
