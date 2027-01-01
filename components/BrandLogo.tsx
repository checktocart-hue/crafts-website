import Link from "next/link";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showSubtitle?: boolean;
}

export default function BrandLogo({
  variant = "light",
  showSubtitle = true,
}: BrandLogoProps) {
  const isDark = variant === "dark";

  return (
    <Link href="/" className="inline-flex items-center gap-3 group">
      {!isDark && (
        <span className="w-10 h-10 rounded-xl bg-[#132238] border-2 border-[#C59B43] flex items-center justify-center shrink-0 shadow-sm">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#C59B43"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10Z" />
            <path d="M9 21v-7h6v7" />
          </svg>
        </span>
      )}
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-bold text-2xl tracking-tight ${
            isDark ? "text-white" : "text-[#132238]"
          }`}
        >
          Crafts
          <span className="italic text-[#C59B43] mx-0.5">&amp;</span>
          Kits
        </span>
        {showSubtitle && !isDark && (
          <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#5C6672] mt-1">
            Miniature Workshop
          </span>
        )}
      </span>
    </Link>
  );
}