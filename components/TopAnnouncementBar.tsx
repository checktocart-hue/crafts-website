import Link from "next/link";

export default function TopAnnouncementBar() {
  return (
    <aside
      aria-label="January 2027 Builder Announcement"
      className="bg-[#132238] text-slate-100 text-xs sm:text-sm py-2.5 px-4 text-center font-medium shadow-sm border-b border-[#C59B43]/50"
    >
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
        <Link
          href="/deals"
          className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 hover:text-[#F4E8CC] transition-colors"
        >
          <span className="bg-[#C59B43] text-[#132238] font-extrabold text-[10px] sm:text-xs uppercase tracking-wider px-2 py-0.5 rounded">
            New Year 2027
          </span>
          <span>
            January kit deals, beginner book nooks & workbench picks for{" "}
            <strong className="text-[#F4E8CC]">2027</strong>
          </span>
          <span className="underline font-bold text-[#C59B43]">
            Browse 2027 Deals →
          </span>
        </Link>

        <span className="hidden md:inline text-[#C59B43]/60" aria-hidden="true">
          •
        </span>

        <Link
          href="/free-checklist"
          className="hidden md:inline-flex items-center gap-1 text-slate-200 hover:text-[#F4E8CC] underline font-semibold transition-colors"
        >
          <span>Free Printable Build Checklist</span>
        </Link>
      </div>
    </aside>
  );
}
