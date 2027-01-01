"use client";

import { useState } from "react";
import Link from "next/link";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/app/lib/firebase";
import { CheckCircle2, FileDown } from "lucide-react";

export default function HomeChecklistSubscribe() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim().toLowerCase();
    if (!cleaned) return;

    setStatus("loading");
    try {
      await addDoc(collection(db, "subscribers"), {
        email: cleaned,
        subscribedAt: new Date().toISOString(),
        source: "homepage_checklist_banner",
      });
      setStatus("success");
      setEmail("");
    } catch (err) {
      console.error("Homepage subscribe error:", err);
      setStatus("error");
    }
  };

  return (
    <div className="bg-[#FAF6EE] border-2 border-[#C59B43] rounded-2xl p-7 md:p-10 shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 bg-[#132238] text-[#F2C12E] text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
            <FileDown size={13} /> Free Printable + Weekly Build Notes
          </span>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#132238] leading-tight mb-3">
            Get the Free 1-Page Pre-Build Workbench Checklist
          </h2>
          <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed mb-4">
            Before you punch out a single laser-cut piece, run through our
            12-point sheet so you test LEDs early, pick non-fogging window glue,
            and never snap a tight MDF tab.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold text-[#132238]">
            <li className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={15} className="text-emerald-700" /> Printable
              1-page PDF
            </li>
            <li className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={15} className="text-emerald-700" /> New kit
              reviews &amp; tool deals
            </li>
            <li className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={15} className="text-emerald-700" />{" "}
              Unsubscribe anytime
            </li>
          </ul>
        </div>

        <div className="lg:col-span-5">
          {status === "success" ? (
            <div className="bg-emerald-50 border border-emerald-300 rounded-xl p-5 text-center space-y-3">
              <p className="text-sm font-extrabold text-emerald-900">
                You&apos;re in! Your free checklist is ready.
              </p>
              <Link
                href="/free-checklist"
                className="inline-block w-full bg-[#132238] hover:bg-black text-white font-bold text-sm px-5 py-3 rounded-xl transition"
              >
                Open &amp; Print Checklist &rarr;
              </Link>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white border border-[#D9CEB8] rounded-xl p-5 space-y-3 shadow-sm"
            >
              <label
                htmlFor="home-checklist-email"
                className="block text-xs font-extrabold uppercase tracking-wider text-[#132238]"
              >
                Send me the free checklist
              </label>
              <input
                id="home-checklist-email"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-[#D9CEB8] rounded-lg px-4 py-3 text-sm bg-[#FAF6EE]/40 focus:outline-none focus:border-[#132238]"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full bg-[#F2C12E] hover:bg-[#e5b31d] text-[#0B1526] font-extrabold text-sm px-5 py-3 rounded-lg transition disabled:opacity-70"
              >
                {status === "loading"
                  ? "Subscribing..."
                  : "Get Free Checklist & Subscribe →"}
              </button>
              {status === "error" && (
                <p className="text-xs text-red-600 font-semibold">
                  Something went wrong. Please try again.
                </p>
              )}
              <p className="text-[11px] text-gray-500 leading-snug">
                No spam—unsubscribe in one click. Read our{" "}
                <Link href="/privacy" className="underline hover:text-gray-900">
                  Privacy Policy
                </Link>
                .
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}