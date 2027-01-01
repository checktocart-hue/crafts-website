"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Menu,
  ChevronDown,
  X,
  BookOpen,
  Ruler,
  Droplets,
  LifeBuoy,
  Wrench,
} from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery("");
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className="bg-[#FAF6EE]/95 backdrop-blur-md sticky top-0 z-50 border-b border-[#D9CEB8] font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4 relative">
          {/* LEFT: Brand Logo */}
          <div className="flex-shrink-0">
            <BrandLogo variant="light" showSubtitle={true} />
          </div>

          {/* CENTER: Desktop Editorial Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#132238]"
          >
            {/* REVIEWS / CHOOSE DROPDOWN */}
            <div className="relative group py-2">
              <Link
                href="/reviews"
                className="inline-flex items-center gap-1 hover:text-[#8C6A1E] transition-colors"
              >
                Choose <ChevronDown size={14} className="opacity-70" />
              </Link>
              <div className="absolute top-full left-0 w-60 bg-[#FAF6EE] shadow-xl rounded-xl border border-[#D9CEB8] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0 overflow-hidden z-50">
                <div className="py-2 flex flex-col">
                  <div className="px-4 py-1.5 text-[10px] font-extrabold text-[#8C6A1E] uppercase tracking-widest border-b border-[#D9CEB8]/60">
                    Kit Categories
                  </div>
                  <Link
                    href="/reviews?cat=book-nooks"
                    className="px-4 py-2.5 text-sm text-[#132238] hover:bg-[#F3EBDC] hover:text-[#8C6A1E] transition"
                  >
                    Book Nooks
                  </Link>
                  <Link
                    href="/reviews?cat=dollhouses"
                    className="px-4 py-2.5 text-sm text-[#132238] hover:bg-[#F3EBDC] hover:text-[#8C6A1E] transition"
                  >
                    Miniature Houses
                  </Link>
                  <Link
                    href="/reviews?cat=metal-models"
                    className="px-4 py-2.5 text-sm text-[#132238] hover:bg-[#F3EBDC] hover:text-[#8C6A1E] transition"
                  >
                    3D Metal Models
                  </Link>
                  <Link
                    href="/reviews"
                    className="px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#1E4D3B] bg-[#F3EBDC]/60 hover:bg-[#F3EBDC] border-t border-[#D9CEB8]/60 transition"
                  >
                    View All Reviews &rarr;
                  </Link>
                </div>
              </div>
            </div>

            {/* BUILD / GUIDES DROPDOWN */}
            <div className="relative group py-2">
              <Link
                href="/blog"
                className="inline-flex items-center gap-1 hover:text-[#8C6A1E] transition-colors"
              >
                Build <ChevronDown size={14} className="opacity-70" />
              </Link>
              <div className="absolute top-full left-0 w-60 bg-[#FAF6EE] shadow-xl rounded-xl border border-[#D9CEB8] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0 overflow-hidden z-50">
                <div className="py-2 flex flex-col">
                  <div className="px-4 py-1.5 text-[10px] font-extrabold text-[#8C6A1E] uppercase tracking-widest border-b border-[#D9CEB8]/60">
                    Guides &amp; Resources
                  </div>
                  <Link
                    href="/blog?cat=buying-guides"
                    className="px-4 py-2.5 text-sm text-[#132238] hover:bg-[#F3EBDC] hover:text-[#8C6A1E] transition"
                  >
                    Buying Guides
                  </Link>
                  <Link
                    href="/blog?cat=tutorials"
                    className="px-4 py-2.5 text-sm text-[#132238] hover:bg-[#F3EBDC] hover:text-[#8C6A1E] transition"
                  >
                    Build Tutorials
                  </Link>
                  <Link
                    href="/toolkit"
                    className="px-4 py-2.5 text-sm text-[#132238] hover:bg-[#F3EBDC] hover:text-[#8C6A1E] transition"
                  >
                    9-Piece Starter Toolkit
                  </Link>
                  <Link
                    href="/free-checklist"
                    className="px-4 py-2.5 text-sm font-bold text-[#1E4D3B] hover:bg-[#F3EBDC] transition"
                  >
                    Free Pre-Build Checklist
                  </Link>
                  <Link
                    href="/blog"
                    className="px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#132238] bg-[#F3EBDC]/60 hover:bg-[#F3EBDC] border-t border-[#D9CEB8]/60 transition"
                  >
                    All Blog Articles &rarr;
                  </Link>
                </div>
              </div>
            </div>

            {/* TOOLS & CALCULATORS DROPDOWN */}
            <div className="relative group py-2">
              <Link
                href="/tools"
                className="inline-flex items-center gap-1 hover:text-[#8C6A1E] transition-colors"
              >
                Tools &amp; Rescue <ChevronDown size={14} className="opacity-70" />
              </Link>
              <div className="absolute top-full left-0 w-64 bg-[#FAF6EE] shadow-xl rounded-xl border border-[#D9CEB8] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0 overflow-hidden z-50">
                <div className="py-2 flex flex-col">
                  <div className="px-4 py-1.5 text-[10px] font-extrabold text-[#8C6A1E] uppercase tracking-widest border-b border-[#D9CEB8]/60">
                    Free Interactive Tools
                  </div>
                  <Link
                    href="/tools/scale-calculator"
                    className="px-4 py-2.5 text-sm text-[#132238] hover:bg-[#F3EBDC] hover:text-[#8C6A1E] transition flex items-center gap-2.5"
                  >
                    <Ruler size={15} className="text-[#8C6A1E]" />
                    Scale Calculator
                  </Link>
                  <Link
                    href="/tools/adhesive-selector"
                    className="px-4 py-2.5 text-sm text-[#132238] hover:bg-[#F3EBDC] hover:text-[#8C6A1E] transition flex items-center gap-2.5"
                  >
                    <Droplets size={15} className="text-[#1E4D3B]" />
                    Adhesive Selector
                  </Link>
                  <Link
                    href="/tools/troubleshooting-assistant"
                    className="px-4 py-2.5 text-sm text-[#132238] hover:bg-[#F3EBDC] hover:text-[#8C6A1E] transition flex items-center gap-2.5"
                  >
                    <LifeBuoy size={15} className="text-amber-700" />
                    Troubleshooting Assistant
                  </Link>
                  <Link
                    href="/tools"
                    className="px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#132238] bg-[#F3EBDC]/60 hover:bg-[#F3EBDC] border-t border-[#D9CEB8]/60 flex items-center gap-1.5 transition"
                  >
                    <Wrench size={13} /> All Tools &amp; Gear &rarr;
                  </Link>
                </div>
              </div>
            </div>

            <Link
              href="/deals"
              className="hover:text-[#8C6A1E] transition-colors"
            >
              Deals
            </Link>

            <Link
              href="/about"
              className="hover:text-[#8C6A1E] transition-colors"
            >
              About
            </Link>
          </nav>

          {/* RIGHT: Search + Rescue Handbook CTA + Mobile Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3 flex-shrink-0">
            {/* Expandable Search Input */}
            <div
              className={`absolute right-4 sm:right-6 lg:right-8 top-1/2 -translate-y-1/2 bg-white border border-[#C59B43] flex items-center transition-all duration-200 shadow-lg rounded-full z-30 ${
                isSearchOpen
                  ? "w-[calc(100%-2rem)] sm:w-80 opacity-100 visible px-2 py-1"
                  : "w-0 opacity-0 invisible overflow-hidden border-0"
              }`}
            >
              <form
                onSubmit={handleSearchSubmit}
                className="w-full flex items-center"
              >
                <Search size={16} className="text-[#8C6A1E] ml-2 shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  aria-label="Search CraftsAndKits"
                  placeholder="Search kits, glues, guides..."
                  className="w-full px-3 py-1.5 text-sm outline-none text-[#132238] placeholder-gray-400 bg-transparent min-w-0"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button
                  type="button"
                  aria-label="Close search"
                  onClick={() => setIsSearchOpen(false)}
                  className="p-1.5 text-gray-400 hover:text-[#132238] rounded-full hover:bg-[#FAF6EE]"
                >
                  <X size={16} />
                </button>
              </form>
            </div>

            <button
              type="button"
              aria-label="Open search"
              onClick={() => setIsSearchOpen(true)}
              className={`p-2 text-[#132238] hover:text-[#8C6A1E] hover:bg-[#F3EBDC] rounded-full transition ${
                isSearchOpen ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
            >
              <Search size={20} />
            </button>

            <Link
              href="/handbook"
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#1E4D3B] hover:bg-[#163a2c] text-white px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition shadow-sm"
            >
              <BookOpen size={15} className="text-[#F2C12E]" />
              <span>Rescue Handbook</span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              className="lg:hidden p-2 text-[#132238] hover:bg-[#F3EBDC] rounded-lg transition"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU DRAWER */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF6EE] border-t border-[#D9CEB8] px-4 pt-4 pb-8 shadow-xl max-h-[calc(100vh-5rem)] overflow-y-auto">
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center bg-white border border-[#D9CEB8] rounded-xl overflow-hidden mb-5"
          >
            <input
              type="text"
              placeholder="Search kits, glues, guides..."
              className="flex-grow px-4 py-2.5 outline-none text-sm text-[#132238]"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="px-4 py-2.5 bg-[#F3EBDC] text-[#132238] border-l border-[#D9CEB8]"
            >
              <Search size={18} />
            </button>
          </form>

          <div className="flex flex-col space-y-1 text-base font-bold text-[#132238]">
            <Link
              href="/reviews"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-3 border-b border-[#D9CEB8]/70 hover:text-[#8C6A1E]"
            >
              Kit Reviews &amp; Comparisons
            </Link>
            <Link
              href="/blog"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-3 border-b border-[#D9CEB8]/70 hover:text-[#8C6A1E]"
            >
              Build Guides &amp; Tutorials
            </Link>
            <Link
              href="/tools"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-3 border-b border-[#D9CEB8]/70 hover:text-[#8C6A1E]"
            >
              Free Tools &amp; Calculators
            </Link>
            <div className="pl-4 py-2 flex flex-col space-y-2 text-sm font-semibold text-[#4B5563] border-b border-[#D9CEB8]/70">
              <Link
                href="/tools/scale-calculator"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-[#132238]"
              >
                &bull; Miniature Scale Calculator
              </Link>
              <Link
                href="/tools/adhesive-selector"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-[#132238]"
              >
                &bull; Miniature Adhesive Selector
              </Link>
              <Link
                href="/tools/troubleshooting-assistant"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-[#132238]"
              >
                &bull; Troubleshooting Assistant
              </Link>
            </div>
            <Link
              href="/toolkit"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-3 border-b border-[#D9CEB8]/70 hover:text-[#8C6A1E]"
            >
              9-Piece Starter Toolkit
            </Link>
            <Link
              href="/deals"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-3 border-b border-[#D9CEB8]/70 hover:text-[#8C6A1E]"
            >
              2027 Kit Deals
            </Link>
            <Link
              href="/free-checklist"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-3 border-b border-[#D9CEB8]/70 text-[#1E4D3B]"
            >
              Free Printable Pre-Build Checklist
            </Link>
            <Link
              href="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-3 border-b border-[#D9CEB8]/70 hover:text-[#8C6A1E]"
            >
              About &amp; How We Test
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-3 hover:text-[#8C6A1E]"
            >
              Contact
            </Link>

            <div className="pt-4">
              <Link
                href="/handbook"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#132238] text-[#F2C12E] border border-[#C59B43] font-extrabold text-sm px-5 py-3.5 rounded-xl"
              >
                <BookOpen size={16} />
                Get the Rescue Handbook ($12)
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
