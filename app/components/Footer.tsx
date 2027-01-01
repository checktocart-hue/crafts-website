"use client";

import Link from "next/link";
import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/app/lib/firebase";
import { Facebook, Instagram, Mail, CheckCircle2 } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim().toLowerCase();
    if (!cleaned) return;

    setStatus("loading");
    try {
      await addDoc(collection(db, "subscribers"), {
        email: cleaned,
        subscribedAt: new Date().toISOString(),
        source: "footer_newsletter",
      });
      setStatus("success");
      setEmail("");
    } catch (err) {
      console.error("Footer subscribe error:", err);
      setStatus("error");
    }
  };

  return (
    <footer className="bg-[#0B1526] text-slate-300 border-t-2 border-[#C59B43] font-sans">
      {/* SECTION 1: Compact Newsletter Strip */}
      <div className="border-b border-white/10 bg-[#132238]/70 py-9 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-white tracking-tight">
              Get new miniature kit reviews &amp; build tips
            </h3>
            <p className="text-slate-300 text-sm mt-1">
              Hands-on build notes, safe glue tips, and 2027 kit deals—no spam.
            </p>
          </div>

          <div className="w-full md:w-auto">
            {status === "success" ? (
              <div className="flex items-center justify-center gap-2 text-emerald-300 bg-emerald-950/60 border border-emerald-700/60 px-6 py-3 rounded-xl text-sm font-semibold">
                <CheckCircle2 size={18} />
                <span>You&apos;re on the list! Welcome to the workshop.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-2.5 w-full md:w-[420px]"
              >
                <div className="relative flex-grow">
                  <Mail
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    size={17}
                  />
                  <input
                    type="email"
                    required
                    aria-label="Email address"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#0B1526] border border-white/20 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#C59B43] transition"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="bg-[#C59B43] hover:bg-[#d6ad54] text-[#0B1526] font-extrabold px-6 py-2.5 rounded-xl text-sm transition flex-shrink-0 disabled:opacity-70"
                >
                  {status === "loading" ? "Joining..." : "Subscribe"}
                </button>
              </form>
            )}
            {status === "error" && (
              <p className="text-xs text-rose-400 font-semibold mt-2 text-center md:text-left">
                Something went wrong. Please try again.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* SECTION 2: Navigation Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-sm">
        {/* Column 1: Brand Wordmark & Bio */}
        <div className="space-y-5">
          <BrandLogo variant="dark" showSubtitle={false} />

          <p className="text-slate-400 leading-relaxed text-xs sm:text-sm">
            Independent DIY miniature craft kit reviews, beginner book nook
            guides, metal model comparisons, and free workbench calculators
            written by <strong className="text-white">Rashy Michaels</strong>.
          </p>

          <div className="flex gap-3">
            <a
              href="https://www.instagram.com/crafts.kits"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-[#132238] border border-white/15 flex items-center justify-center text-slate-300 hover:bg-[#C59B43] hover:text-[#0B1526] hover:border-[#C59B43] transition"
            >
              <Instagram size={16} />
            </a>
            <a
              href="https://www.facebook.com/crafts.kits"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full bg-[#132238] border border-white/15 flex items-center justify-center text-slate-300 hover:bg-[#C59B43] hover:text-[#0B1526] hover:border-[#C59B43] transition"
            >
              <Facebook size={16} />
            </a>
            <a
              href="https://www.pinterest.com/craftsandkitscom/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pinterest"
              className="w-9 h-9 rounded-full bg-[#132238] border border-white/15 flex items-center justify-center text-slate-300 hover:bg-[#C59B43] hover:text-[#0B1526] hover:border-[#C59B43] transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.367 18.624 0 12.017 0z" />
              </svg>
            </a>
            <a
              href="https://www.tiktok.com/@craftsnkits"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="w-9 h-9 rounded-full bg-[#132238] border border-white/15 flex items-center justify-center text-slate-300 hover:bg-[#C59B43] hover:text-[#0B1526] hover:border-[#C59B43] transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Column 2: Explore */}
        <div>
          <h3 className="font-extrabold mb-4 text-xs uppercase tracking-widest text-[#C59B43]">
            Explore Kits
          </h3>
          <ul className="space-y-2.5">
            <li>
              <Link
                href="/reviews?cat=book-nooks"
                className="hover:text-[#F4E8CC] transition"
              >
                Book Nooks
              </Link>
            </li>
            <li>
              <Link
                href="/reviews?cat=dollhouses"
                className="hover:text-[#F4E8CC] transition"
              >
                Miniature Houses
              </Link>
            </li>
            <li>
              <Link
                href="/reviews?cat=metal-models"
                className="hover:text-[#F4E8CC] transition"
              >
                3D Metal Models
              </Link>
            </li>
            <li>
              <Link
                href="/reviews"
                className="hover:text-[#F4E8CC] transition"
              >
                Top Rated Kits
              </Link>
            </li>
            <li>
              <Link href="/deals" className="hover:text-[#F4E8CC] transition">
                2027 Kit Deals
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Workbench & Free Tools */}
        <div>
          <h3 className="font-extrabold mb-4 text-xs uppercase tracking-widest text-[#C59B43]">
            Workbench &amp; Tools
          </h3>
          <ul className="space-y-2.5">
            <li>
              <Link
                href="/tools/scale-calculator"
                className="hover:text-[#F4E8CC] transition"
              >
                Scale Calculator
              </Link>
            </li>
            <li>
              <Link
                href="/tools/adhesive-selector"
                className="hover:text-[#F4E8CC] transition"
              >
                Adhesive Selector
              </Link>
            </li>
            <li>
              <Link
                href="/tools/troubleshooting-assistant"
                className="hover:text-[#F4E8CC] transition"
              >
                Troubleshooting Assistant
              </Link>
            </li>
            <li>
              <Link href="/toolkit" className="hover:text-[#F4E8CC] transition">
                9-Piece Starter Toolkit
              </Link>
            </li>
            <li>
              <Link
                href="/free-checklist"
                className="hover:text-[#F4E8CC] transition"
              >
                Free Pre-Build Checklist
              </Link>
            </li>
            <li>
              <Link
                href="/handbook"
                className="text-[#F2C12E] font-semibold hover:underline"
              >
                Rescue Handbook ($12)
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: About & Legal */}
        <div>
          <h3 className="font-extrabold mb-4 text-xs uppercase tracking-widest text-[#C59B43]">
            About &amp; Legal
          </h3>
          <ul className="space-y-2.5">
            <li>
              <Link href="/about" className="hover:text-[#F4E8CC] transition">
                About Crafts&amp;Kits
              </Link>
            </li>
            <li>
              <Link
                href="/how-we-test"
                className="hover:text-[#F4E8CC] transition"
              >
                How We Test
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-[#F4E8CC] transition">
                Blog &amp; Guides
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#F4E8CC] transition">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-[#F4E8CC] transition">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-[#F4E8CC] transition">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link
                href="/disclaimer"
                className="hover:text-[#F4E8CC] transition"
              >
                Affiliate Disclosure
              </Link>
            </li>
            <li>
              <Link href="/cookies" className="hover:text-[#F4E8CC] transition">
                Cookie Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* SECTION 3: Amazon Associates & FTC Compliance Statement */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="bg-[#132238]/80 border border-white/10 rounded-xl p-4 text-[11px] text-slate-400 leading-relaxed">
          <p className="font-semibold text-slate-200 mb-1">
            Affiliate Disclosure Notice
          </p>
          <p>
            CraftsAndKits is a participant in the Amazon Services LLC Associates
            Program and partner affiliate programs, which means we may earn a
            commission when you purchase through our links at no extra cost to
            you. Product prices and availability are subject to change.
          </p>
        </div>
      </div>

      {/* SECTION 4: Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 gap-3">
        <p>&copy; {new Date().getFullYear()} Crafts&amp;Kits. All rights reserved.</p>
        <div className="flex items-center gap-3">
          <span>Independent Miniature Workshop</span>
          <span aria-hidden="true">&bull;</span>
          <Link href="/privacy" className="hover:text-white transition">
            Privacy
          </Link>
          <span aria-hidden="true">&bull;</span>
          <Link href="/contact" className="hover:text-white transition">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
