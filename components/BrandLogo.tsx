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
      <span
        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 overflow-hidden shadow-sm border-2 border-[#C59B43] ${
          isDark ? "bg-[#FAF6EE] p-1" : "bg-white p-1"
        }`}
      >
        <img
          src="/logo.png"
          alt="Crafts&Kits icon"
          className="w-full h-full object-contain"
        />
      </span>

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
