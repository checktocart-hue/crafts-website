import Link from "next/link";

export type TrustLabelType = "BUILT" | "RESEARCHED";

interface TrustBadgeProps {
  type: TrustLabelType;
  /** Optional build time or source label shown next to the badge */
  meta?: string;
  /** Set to false if rendering inside an existing link */
  linked?: boolean;
  className?: string;
}

const BADGE_STYLES: Record<TrustLabelType, { bg: string; text: string; title: string }> = {
  BUILT: {
    bg: "bg-emerald-50 border-emerald-200",
    text: "text-emerald-800",
    title: "Assembled from start to finish by Rashy Michaels. See how we test.",
  },
  RESEARCHED: {
    bg: "bg-amber-50 border-amber-200",
    text: "text-amber-800",
    title: "Researched from manufacturer or authorized retailer specs. See how we test.",
  },
};

export function TrustBadge({
  type,
  meta,
  linked = true,
  className = "",
}: TrustBadgeProps) {
  const style = BADGE_STYLES[type];

  const badge = (
    <span
      title={style.title}
      className={`inline-flex items-center rounded border px-2 py-0.5 text-xs font-bold tracking-wide transition-opacity hover:opacity-80 ${style.bg} ${style.text}`}
    >
      {type}
    </span>
  );

  return (
    <span className={`inline-flex flex-wrap items-center gap-2 ${className}`}>
      {linked ? (
        <Link href="/how-we-test#labels" aria-label={`${type} - How we test and review`}>
          {badge}
        </Link>
      ) : (
        badge
      )}
      {meta && <span className="text-xs text-neutral-600">{meta}</span>}
    </span>
  );
}
