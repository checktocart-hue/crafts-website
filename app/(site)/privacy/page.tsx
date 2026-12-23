import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | CraftsAndKits",
  description:
    "How CraftsAndKits collects, uses, and protects visitor data, including Google AdSense and affiliate cookie disclosures.",
  alternates: {
    canonical: "https://www.craftsandkits.com/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-2">Privacy Policy</h1>
      <p className="text-gray-500 mb-10">Last updated: December 23, 2026</p>

      <div className="prose prose-lg prose-gray max-w-none">
        <p>
          At CraftsAndKits, accessible from{" "}
          <strong>www.craftsandkits.com</strong> and operated by{" "}
          <strong>M O B Global Systems Ltd</strong>, one of our main priorities
          is the privacy of our visitors. This Privacy Policy explains what
          information is collected and recorded by CraftsAndKits and how we use
          it.
        </p>

        <h3>Log Files</h3>
        <p>
          CraftsAndKits follows a standard procedure of using log files. These
          files log visitors when they visit websites. All hosting companies do
          this as part of hosting services&apos; analytics. The information
          collected by log files includes internet protocol (IP) addresses,
          browser type, Internet Service Provider (ISP), date and time stamp,
          referring/exit pages, and possibly the number of clicks. This data is
          not linked to any information that is personally identifiable.
        </p>

        <h3>Cookies and Web Beacons</h3>
        <p>
          Like most websites, CraftsAndKits uses cookies to store visitor
          preferences and optimize user experience based on browser type and
          other information. For more details, please review our{" "}
          <Link href="/cookies" className="text-blue-600 hover:underline">
            Cookie Policy
          </Link>
          .
        </p>

        <h3>Google AdSense and Third-Party Advertising Cookies</h3>
        <p>
          Google, as a third-party vendor, uses cookies to serve ads on
          CraftsAndKits. Google&apos;s use of advertising cookies enables it and
          its partners to serve ads to our site visitors based on their visit to
          CraftsAndKits and other sites on the Internet.
        </p>
        <p>
          To learn more about how Google collects and processes data when you
          use sites that partner with Google, please visit{" "}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            How Google uses information from sites or apps that use our services
          </a>
          .
        </p>
        <p>
          Users may opt out of personalized advertising at any time by visiting{" "}
          <a
            href="https://adssettings.google.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            Google Ads Settings
          </a>
          .
        </p>
        <p>
          Furthermore, CraftsAndKits may use other third-party ad networks to
          serve advertisements. You can opt out of some third-party
          vendors&apos; uses of cookies for personalized advertising by visiting{" "}
          <a
            href="https://optout.aboutads.info/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            www.aboutads.info
          </a>
          .
        </p>

        <h3>Affiliate Tracking Cookies</h3>
        <p>
          CraftsAndKits participates in affiliate marketing programs, including
          the Amazon Services LLC Associates Program and Robotime&apos;s
          affiliate program. When you click an affiliate link on our site, the
          retailer may place a cookie in your browser to track qualifying
          purchases.
        </p>

        <h3>Third-Party Privacy Policies</h3>
        <p>
          CraftsAndKits&apos;s Privacy Policy does not apply to other
          advertisers or external websites. We advise you to consult the
          respective Privacy Policies of those third-party ad servers or
          retailers for more detailed information, including their practices and
          instructions on how to opt out of certain options.
        </p>

        <h3>Your Privacy Rights (GDPR, UK, Switzerland &amp; CCPA)</h3>
        <p>
          Depending on your location, you may have the right to request access
          to, correction of, or deletion of personal data we hold about you, as
          well as the right to withdraw or update consent for non-essential
          advertising cookies at any time. Visitors in the EEA, UK, and
          Switzerland can manage their advertising consent choices through our
          cookie consent banner. To exercise any privacy right or ask questions
          about this policy, email us at{" "}
          <a
            href="mailto:hello@craftsandkits.com"
            className="text-blue-600 hover:underline"
          >
            hello@craftsandkits.com
          </a>
          .
        </p>

        <h3>Children&apos;s Information</h3>
        <p>
          CraftsAndKits does not knowingly collect any Personal Identifiable
          Information from children under the age of 13. If you believe your
          child provided this kind of information on our website, please contact
          us immediately at{" "}
          <a
            href="mailto:hello@craftsandkits.com"
            className="text-blue-600 hover:underline"
          >
            hello@craftsandkits.com
          </a>{" "}
          and we will promptly remove it from our records.
        </p>

        <h3>Consent</h3>
        <p>
          By using our website, you hereby consent to our Privacy Policy and
          agree to our{" "}
          <Link href="/terms" className="text-blue-600 hover:underline">
            Terms and Conditions
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
