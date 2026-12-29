"use client";

import { useState } from "react";
import Link from "next/link";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/app/lib/firebase";

const CHECKLIST_SECTIONS = [
  {
    title: "1. Before You Punch Out a Single Part",
    items: [
      "Clear a bright, flat workspace and lay down a dark cutting mat (light wood & tiny beads show up instantly).",
      "Check the parts list against every wood sheet, paper sheet, and accessory bag before opening packets.",
      "Take a quick phone photo of the parts inventory and instruction manual pages in case a page tears.",
      "Test your LED strip, battery box, and touch/motion switch BEFORE gluing any walls together.",
    ],
  },
  {
    title: "2. Essential Workbench Tools Ready",
    items: [
      "Tacky PVA glue (for wood & paper) + toothpick or precision tip bottle for tiny dots.",
      "Clear-drying craft glue (e.g., B-7000) for plastic, acrylic windows, and metal accents—never superglue near clear windows.",
      "Fine-tip angled tweezers + small magnetic dish or egg carton for loose parts.",
      "Fine-grit sandpaper (400–600 grit) or nail file to ease tight snap-fit tabs without forcing them.",
    ],
  },
  {
    title: "3. Smart Build Habits (Prevent Snapped Tabs)",
    items: [
      "Dry-fit every wooden wall and tab first before applying glue.",
      "Push tabs out gently from the back of the sheet; score stubborn laser-cut bridges with a craft blade.",
      "Label wire polarity (+/-) and route LED wires cleanly before closing the roof or back panel.",
      "Let major structural joints cure 15–20 minutes before sliding the finished kit onto a shelf.",
    ],
  },
];

export default function FreeChecklistGate() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "unlocked" | "error">("idle");

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedEmail = email.trim().toLowerCase();
    if (!cleanedEmail) return;

    setStatus("loading");
    try {
      await addDoc(collection(db, "subscribers"), {
        email: cleanedEmail,
        subscribedAt: new Date().toISOString(),
        source: "free_checklist",
      });
      setStatus("unlocked");
      setEmail("");
    } catch (error) {
      console.error("Checklist signup error:", error);
      setStatus("error");
    }
  };

  if (status !== "unlocked") {
    return (
      <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-8 md:p-10 shadow-sm">
        <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
          100% Free Printable · Instant Access
        </span>
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-3">
          The Miniature Builder's Pre-Build Checklist
        </h1>
        <p className="text-gray-700 text-lg leading-relaxed mb-6">
          Keep this free 1-page workbench checklist beside your cutting mat so you
          never snap a tight tab, glue a dead LED inside a wall, or fog up clear
          acrylic windows.
        </p>

        <form onSubmit={handleUnlock} className="flex flex-col sm:flex-row gap-3 mb-3">
          <input
            type="email"
            required
            aria-label="Email address"
            placeholder="Enter your email to unlock..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3.5 text-base bg-white focus:outline-none focus:border-gray-900"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="bg-gray-900 hover:bg-black text-white font-bold px-6 py-3.5 rounded-xl transition disabled:opacity-70"
          >
            {status === "loading" ? "Unlocking..." : "Unlock Free Checklist →"}
          </button>
        </form>

        {status === "error" && (
          <p className="text-sm text-red-600 font-semibold mb-2">
            Something went wrong. Please try again.
          </p>
        )}

        <p className="text-xs text-gray-600">
          Free forever. We'll also send occasional hands-on kit reviews and build
          tips—unsubscribe in one click. See our{" "}
          <Link href="/privacy" className="underline hover:text-gray-900">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Print Controls (hidden when printing) */}
      <div className="print:hidden flex flex-wrap items-center justify-between gap-4 bg-emerald-50 border border-emerald-200 rounded-xl p-4 mb-8">
        <p className="text-sm font-semibold text-emerald-900">
          Unlocked! Print this page or choose “Save as PDF” in your print dialog.
        </p>
        <button
          type="button"
          onClick={() => window.print()}
          className="bg-gray-900 hover:bg-black text-white font-bold text-sm px-5 py-2.5 rounded-lg transition"
        >
          Print / Save as PDF
        </button>
      </div>

      {/* Printable 1-Page Sheet */}
      <div className="bg-white border-2 border-gray-900 rounded-xl p-8 print:border-0 print:p-0">
        <div className="border-b-2 border-gray-900 pb-4 mb-6 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
              CraftsAndKits.com · Free Workbench Sheet
            </p>
            <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 mt-1">
              Miniature Builder's Pre-Build Checklist
            </h1>
          </div>
          <span className="text-xs text-gray-500">By Rashy Michaels</span>
        </div>

        <div className="space-y-6">
          {CHECKLIST_SECTIONS.map((section) => (
            <section key={section.title}>
              <h2 className="text-lg font-bold text-gray-900 mb-3">
                {section.title}
              </h2>
              <ul className="space-y-2.5">
                {section.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-800 text-sm leading-relaxed">
                    <span
                      aria-hidden="true"
                      className="mt-1 inline-block w-4 h-4 border-2 border-gray-700 rounded-sm flex-shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="mt-8 pt-4 border-t border-gray-200 text-xs text-gray-500 flex justify-between">
          <span>© CraftsAndKits.com</span>
          <span>Need deeper repair fixes? Visit craftsandkits.com/handbook</span>
        </div>
      </div>

      {/* Optional Paid Upsell (hidden when printing) */}
      <div className="print:hidden mt-10 p-6 bg-[#132238] border-2 border-[#C59B43] text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#C59B43]">
            Want the Full 25-Fix Workshop Manual? ($12)
          </p>
          <p className="text-sm text-slate-200 mt-1">
            Get step-by-step diagrams for snapped tabs, LED rewiring, and printable glue charts in{" "}
            <strong>The Miniature Maker's Rescue Handbook</strong>.
          </p>
        </div>
        <Link
          href="/handbook"
          className="bg-[#C59B43] hover:bg-[#d6ad54] text-[#132238] font-extrabold text-sm px-5 py-3 rounded-xl whitespace-nowrap"
        >
          View Handbook ($12) →
        </Link>
      </div>
    </div>
  );
}
