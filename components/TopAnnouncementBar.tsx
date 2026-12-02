import Link from "next/link";

export default function TopAnnouncementBar() {
  return (
    <aside
      aria-label="Christmas Announcement"
      className="bg-gradient-to-r from-emerald-950 via-green-900 to-rose-950 text-amber-50 text-xs sm:text-sm py-2.5 px-4 text-center font-medium shadow-sm border-b border-amber-400/40"
    >
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
        <Link
          href="/deals"
          className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 hover:text-amber-300 transition-colors"
        >
          <span className="bg-amber-300 text-emerald-950 font-extrabold text-[10px] sm:text-xs uppercase tracking-wider px-2 py-0.5 rounded">
            🎄 Christmas Garden
          </span>
          <span>
            Holiday book nooks, winter village kits &amp; gift picks for{" "}
            <strong className="text-amber-200">December 2026</strong>
          </span>
          <span className="underline font-bold text-amber-300">
            Shop Christmas Deals →
          </span>
        </Link>

        <span className="hidden md:inline text-amber-300/60" aria-hidden="true">
          •
        </span>

        <Link
          href="/blog/christmas-miniature-kits"
          className="hidden md:inline-flex items-center gap-1 text-emerald-100 hover:text-amber-300 underline font-semibold transition-colors"
        >
          <span>2026 Christmas Gift Guide</span>
        </Link>
      </div>
    </aside>
  );
}
