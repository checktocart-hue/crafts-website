import Link from "next/link";

interface ReviewDisclosureProps {
  /** Set if the kit was sent free of charge (e.g., "Robotime") */
  sampleFrom?: string;
  /** Set to true if the page promotes The Miniature Maker's Rescue Handbook */
  promotesOwnProduct?: boolean;
  /** Optional class override */
  className?: string;
}

export function ReviewDisclosure({
  sampleFrom,
  promotesOwnProduct = false,
  className = "",
}: ReviewDisclosureProps) {
  return (
    <aside
      aria-label="Editorial disclosure"
      className={`rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-xs leading-relaxed text-neutral-700 ${className}`}
    >
      {sampleFrom && (
        <span className="font-semibold text-neutral-900">
          Review sample: {sampleFrom} sent this kit free of charge for review.{" "}
        </span>
      )}
      <span>
        Some links on this page are affiliate links, which may earn CraftsAndKits.com a commission
        at no extra cost to you.{" "}
      </span>
      {promotesOwnProduct && (
        <span>
          This page also mentions <em>The Miniature Maker&apos;s Rescue Handbook</em>, which is my
          own product.{" "}
        </span>
      )}
      <Link href="/how-we-test#monetization" className="font-medium text-emerald-800 underline">
        How we test &amp; make money
      </Link>
    </aside>
  );
}
