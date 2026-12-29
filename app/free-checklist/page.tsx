import type { Metadata } from "next";
import FreeChecklistGate from "@/components/FreeChecklistGate";

export const metadata: Metadata = {
  title: "Free Printable Miniature Pre-Build Checklist | CraftsAndKits",
  description:
    "Download our free 1-page printable pre-build checklist for DIY book nooks, miniature dollhouses, and metal models.",
  alternates: {
    canonical: "https://www.craftsandkits.com/free-checklist",
  },
};

export default function FreeChecklistPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-14">
      <FreeChecklistGate />
    </main>
  );
}
