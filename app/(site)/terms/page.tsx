import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms and Conditions | CraftsAndKits",
  description: "Terms and conditions for using CraftsAndKits.com.",
  alternates: {
    canonical: "https://www.craftsandkits.com/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-serif font-bold mb-8">Terms and Conditions</h1>
      <div className="prose prose-stone max-w-none text-gray-600">
        <p>
          <strong>Last Updated: December 23, 2026</strong>
        </p>

        <h3>1. Acceptance of Terms</h3>
        <p>
          By accessing and using CraftsAndKits (accessible at{" "}
          <strong>www.craftsandkits.com</strong>), operated by{" "}
          <strong>M O B Global Systems Ltd</strong>, you accept and agree to be
          bound by the terms and provisions of this agreement.
        </p>

        <h3>2. Use License</h3>
        <p>
          Permission is granted to temporarily view or download one copy of the
          materials on CraftsAndKits&apos;s website for personal, non-commercial
          transitory viewing only. You may not republish, copy, or redistribute
          our guides, photos, or reviews without prior written permission.
        </p>

        <h3>3. Disclaimer</h3>
        <p>
          The materials on CraftsAndKits&apos;s website are provided on an
          &apos;as is&apos; basis for general informational and hobby purposes.
          CraftsAndKits makes no warranties, expressed or implied, and hereby
          disclaims and negates all other warranties including, without
          limitation, implied warranties or conditions of merchantability,
          fitness for a particular purpose, or non-infringement of intellectual
          property or other violation of rights. Always follow the safety
          instructions and age ratings provided by kit manufacturers.
        </p>

        <h3>4. Limitations</h3>
        <p>
          In no event shall CraftsAndKits, M O B Global Systems Ltd, or its
          suppliers be liable for any damages (including, without limitation,
          damages for loss of data or profit, or due to business interruption)
          arising out of the use or inability to use the materials on
          CraftsAndKits&apos;s website.
        </p>

        <h3>5. External Links and Third-Party Retailers</h3>
        <p>
          CraftsAndKits contains links to third-party websites and retailers,
          including Amazon and Robotime. We do not control these external sites
          and are not responsible for their content, pricing, availability, or
          privacy practices. Purchases made through third-party links are
          governed by the respective retailer&apos;s terms and policies. For
          details on how we earn commissions, please see our{" "}
          <Link href="/disclaimer" className="text-blue-600 hover:underline">
            Affiliate Disclaimer
          </Link>
          .
        </p>

        <h3>6. Contact Information</h3>
        <p>
          If you have any questions about these Terms and Conditions, please
          contact us at{" "}
          <a
            href="mailto:hello@craftsandkits.com"
            className="text-blue-600 hover:underline"
          >
            hello@craftsandkits.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
