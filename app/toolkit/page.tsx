import type { Metadata } from 'next';
import Link from 'next/link';

// =========================================================================
// 1. AMAZON AFFILIATE & IMAGE LINKS (9 STARTER MINIATURE TOOLS)
// =========================================================================
const TOOLKIT_LINKS = {
  // --- HANDBOOK DIGITAL PRODUCT LINK & PRICE ---
  gumroadSale: 'https://craftsman353.gumroad.com/l/miniature-rescue-handbook',
  handbookPrice: '$12',

  // --- 9 STARTER MINIATURE TOOLS ---
  cuttingMat: 'https://link.amazon/B03ZoVlWQ',
  cuttingMatImage:
    'https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81tXHyS61ZL._AC_SL1500_.jpg',

  tweezersSet: 'https://link.amazon/B09xDoavz',
  tweezersSetImage:
    'https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51mm8AGhv3L._AC_SL1500_.jpg',

  craftKnife11: 'https://link.amazon/B05PmYGsn',
  craftKnife11Image:
    'https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71gnHbRa6QL._AC_SL1500_.jpg',

  flushNippers: 'https://link.amazon/B0cCZF0rZ',
  flushNippersImage:
    'https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71MVBXqJjIL._AC_SL1500_.jpg',

  sandingSticks: 'https://link.amazon/B01wstxXD',
  sandingSticksImage:
    'https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61d9OVL4yTL._SL1000_.jpg',

  steelRuler: 'https://link.amazon/B0hdU09DC',
  steelRulerImage:
    'https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/911N935s6pL._AC_SL1500_.jpg',

  toothpicks: 'https://link.amazon/B05AmCwGJ',
  toothpicksImage:
    'https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81wfbotOW-L._AC_SL1500_.jpg',

  partsTray: 'https://link.amazon/B04aJBQbp',
  partsTrayImage:
    'https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81xXhrw17VL._AC_SL1500_.jpg',

  taskLamp: 'https://link.amazon/B07ixNH5s',
  taskLampImage:
    'https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61KGbmVZEgL._AC_SL1500_.jpg',

  // --- BUNDLE AFFILIATE / COMBINED SEARCH LINKS ---
  starterBundleLink: '',
  essentialBundleLink: '',
  proBundleLink: '',

  // --- SAFE ADHESIVES (MODULE 3 MATRIX) ---
  whitePvaGlue: '',
  tackyGlue: '',
  clearFlexibleGlue: '', // e.g., B-7000 or Beacon 3-in-1
  glueStick: '',
  superGlueGel: '',

  // --- HELPFUL EXTRAS (NOT INCLUDED IN MOST KITS) ---
  aaaBatteries: '',
  usbCCable: '',
  dustingBrush: '',
  acrylicDisplayCase: '',
};

export const metadata: Metadata = {
  title: 'Christmas Miniature Starter Toolkit & Glue Guide | CraftsAndKits',
  description:
    "Christmas 2026 starter toolkit, gift bundles, and safe glue guide from The Miniature Maker's Rescue Handbook—tweezers, #11 knives, flush nippers, and non-fogging adhesives.",
  alternates: {
    canonical: 'https://www.craftsandkits.com/toolkit',
  },
  openGraph: {
    title: "The Miniature Maker's Christmas Starter Toolkit & Safe Glue Guide",
    description:
      "Holiday companion workbench guide to The Miniature Maker's Rescue Handbook: 9 essential tools, gift kit bundles, adhesive compatibility matrix, and kit prep supplies.",
    url: 'https://www.craftsandkits.com/toolkit',
    type: 'website',
  },
};

interface ToolItem {
  num: string;
  name: string;
  fixRef: string;
  role: string;
  buyingTip: string;
  imageUrl?: string;
  amazonUrl?: string;
  reviewSlug?: string;
}

const STARTER_TOOLS: ToolItem[] = [
  {
    num: '01',
    name: 'Self-Healing Cutting Mat',
    fixRef: 'Module 1 • Fix 04 & 08',
    role: 'Protects your table or desk, preserves sharp #11 knife tips, and provides a built-in 90° grid for squaring miniature walls.',
    buyingTip: 'A compact A4 or 9×12 inch dark matte mat gives strong contrast against light birch wood and white paper.',
    imageUrl: TOOLKIT_LINKS.cuttingMatImage,
    amazonUrl: TOOLKIT_LINKS.cuttingMat,
  },
  {
    num: '02',
    name: 'Straight & Curved Fine-Point Tweezers',
    fixRef: 'Module 1 • Fixes 01 & 22',
    role: 'Straight tips place tiny books, bottles, and ornaments; curved tips hold corner gussets and seat micro-JST LED plugs.',
    buyingTip: 'Look for non-magnetic stainless steel with smooth, flush-closing tips rather than serrated jaws that dent soft wood.',
    imageUrl: TOOLKIT_LINKS.tweezersSetImage,
    amazonUrl: TOOLKIT_LINKS.tweezersSet,
  },
  {
    num: '03',
    name: 'Precision #11 Craft Knife (with Spare Blades)',
    fixRef: 'Fix 04, 10 & 23',
    role: 'Scores laser-cut holding bridges straight down on your mat, shaves dried PVA ridges, and gently scores 30 AWG wire sleeves.',
    buyingTip: 'Pick a metal handle with a safety cap and keep extra #11 blades on hand—a fresh blade prevents wood splintering.',
    imageUrl: TOOLKIT_LINKS.craftKnife11Image,
    amazonUrl: TOOLKIT_LINKS.craftKnife11,
  },
  {
    num: '04',
    name: 'Flush-Cut Nippers',
    fixRef: 'Module 1 • Clean Part Prep',
    role: 'Snips wooden sprue nibs and plastic runners cleanly on the flat back side without twisting delicate pieces.',
    buyingTip: 'Clean flush cuts on tiny trim leave far less cleanup work than standard wire cutters.',
    imageUrl: TOOLKIT_LINKS.flushNippersImage,
    amazonUrl: TOOLKIT_LINKS.flushNippers,
    reviewSlug: '/blog/godhand-vs-dspiae-the-real-nipper-comparison',
  },
  {
    num: '05',
    name: 'Fine Sanding Sticks (240–400 Grit)',
    fixRef: 'Fixes 05–06 & 16',
    role: 'Removes charred laser nibs flat and trims tight graphite-marked wooden tabs without rounding square corners.',
    buyingTip: 'Rigid slim sticks beat loose sandpaper sheets because they keep narrow 90° wall edges completely flat.',
    imageUrl: TOOLKIT_LINKS.sandingSticksImage,
    amazonUrl: TOOLKIT_LINKS.sandingSticks,
  },
  {
    num: '06',
    name: 'Brushed Steel Ruler',
    fixRef: 'Fixes 19–20',
    role: 'Verifies true kit doorway scale (1:12, 1:24, 1:48) and serves as a cut-proof straightedge for scratch-built shelves.',
    buyingTip: 'Choose a stainless ruler with clear millimeter markings starting flush at the zero edge.',
    imageUrl: TOOLKIT_LINKS.steelRulerImage,
    amazonUrl: TOOLKIT_LINKS.steelRuler,
  },
  {
    num: '07',
    name: 'Wooden Toothpicks & Scrap Cardstock',
    fixRef: 'Fix 11 • Clean Glue Method',
    role: 'Turns any glue bottle into a pinpoint micro-applicator so you transfer 0.5 mm beads instead of flooding seams.',
    buyingTip: 'Plain pointed wooden toothpicks work best—refresh your cardstock glue dot every 10–15 minutes.',
    imageUrl: TOOLKIT_LINKS.toothpicksImage,
    amazonUrl: TOOLKIT_LINKS.toothpicks,
  },
  {
    num: '08',
    name: 'Clear Lidded Compartment Parts Tray',
    fixRef: 'Fix 01 • Lost-Piece System',
    role: 'Sorts punched wood pieces, beads, hinges, and paper cutouts by manual stage so nothing rolls off the bench.',
    buyingTip: 'A shallow organizer with a snap lid lets you pause mid-project safely over the holidays without drafts scattering parts.',
    imageUrl: TOOLKIT_LINKS.partsTrayImage,
    amazonUrl: TOOLKIT_LINKS.partsTray,
  },
  {
    num: '09',
    name: 'Warm Directional Task Lamp',
    fixRef: 'Module 1 • Safe Work Zone',
    role: 'Eliminates hand shadows over the mat so you can read tiny printed part numbers, grain direction, and polarity marks.',
    buyingTip: 'An adjustable-arm warm LED desk lamp reduces eye strain during multi-hour builds.',
    imageUrl: TOOLKIT_LINKS.taskLampImage,
    amazonUrl: TOOLKIT_LINKS.taskLamp,
  },
];

interface GiftBundle {
  title: string;
  targetAudience: string;
  badge: string;
  includedItems: string[];
  whyItWorks: string;
  amazonUrl?: string;
}

const GIFT_BUNDLES: GiftBundle[] = [
  {
    title: 'The Beginner Starter Bundle',
    targetAudience: 'For someone unwrapping their first Rolife, ROKR, or CUTEBEE miniature kit',
    badge: '🎁 STARTER GIFT PICK',
    includedItems: [
      'Self-Healing Cutting Mat',
      'Precision #11 Craft Knife (with Spare Blades)',
      'Straight & Curved Fine-Point Tweezers',
      'Wooden Toothpicks & Scrap Cardstock',
    ],
    whyItWorks:
      'Solves 80% of common first-build frustration by replacing household scissors and tape with true precision tools.',
    amazonUrl: TOOLKIT_LINKS.starterBundleLink,
  },
  {
    title: 'The Essential Builder Bundle',
    targetAudience: 'For hobbyists who already build kits and want cleaner, faster assembly',
    badge: '⭐ MOST POPULAR BUNDLE',
    includedItems: [
      'Everything in the Starter Bundle',
      'Flush-Cut Nippers',
      'Fine Sanding Sticks (240–400 Grit)',
      'Clear Lidded Compartment Parts Tray',
    ],
    whyItWorks:
      'Eliminates splintered sprue nibs, rough laser-cut edges, and lost micro-parts mid-build.',
    amazonUrl: TOOLKIT_LINKS.essentialBundleLink,
  },
  {
    title: 'The Professional Workbench Bundle',
    targetAudience: 'For dedicated miniature collectors, book nook builders, and workshop setups',
    badge: '👑 ULTIMATE WORKBENCH',
    includedItems: [
      'Everything in the Essential Bundle',
      'Warm Directional Task Lamp',
      'Brushed Steel Ruler',
      'Safe Glues & Display Extras (when added)',
    ],
    whyItWorks:
      'Creates a complete, well-lit station for complex builds, scale checks, and long-term display.',
    amazonUrl: TOOLKIT_LINKS.proBundleLink,
  },
];

interface GlueItem {
  name: string;
  fixRef: string;
  bestFor: string;
  caution: string;
  isWarning?: boolean;
  amazonUrl?: string;
}

const SAFE_GLUES: GlueItem[] = [
  {
    name: 'White PVA / Craft Wood Glue',
    fixRef: 'Fix 08, 09 & 15',
    bestFor: 'Raw wood-to-wood frames, corner gussets, rear waste-frame splints, and tissue shims.',
    caution: 'Dries clear with water cleanup while wet. Follow the manufacturer label for grab and full cure times.',
    amazonUrl: TOOLKIT_LINKS.whitePvaGlue,
  },
  {
    name: 'Tacky Craft Glue (Thick PVA)',
    fixRef: 'Fix 09 & 11',
    bestFor: 'Miniature wood furniture, cardstock, fabric edges, and tiny upright props that need thicker grab.',
    caution: 'Lower moisture helps limit paper curling; still apply via toothpick in whisper-thin layers.',
    amazonUrl: TOOLKIT_LINKS.tackyGlue,
  },
  {
    name: 'Clear Flexible Craft Adhesive (e.g., B-7000, Beacon 3-in-1)',
    fixRef: 'Fix 09 & 12',
    bestFor: 'Clear plastic windows, packaging acetate replacements, metal hardware, beads, and mixed materials.',
    caution: 'Does not emit super-glue fogging fumes. Always test one pinpoint dot on a scrap of the same plastic first.',
    amazonUrl: TOOLKIT_LINKS.clearFlexibleGlue,
  },
  {
    name: 'Acid-Free Glue Stick / Paper Adhesive',
    fixRef: 'Fix 13 • Wallpaper',
    bestFor: 'Thin printed wallpaper and paper flooring where liquid glues cause ripples or ink bleed.',
    caution: 'Smooth from the center outward with a card over scrap paper, then press flat under a book.',
    amazonUrl: TOOLKIT_LINKS.glueStick,
  },
  {
    name: 'Cyanoacrylate (CA / Super Glue Gel)',
    fixRef: 'Fix 09 & 15 Caution',
    bestFor: 'Tiny metal wire tips, resin beads, or rapid spot pins far away from clear panels.',
    caution: 'NEVER use near clear plastic windows or acrylic—fumes permanently frost clear panes. Work over parchment or plastic film (not wax paper).',
    isWarning: true,
    amazonUrl: TOOLKIT_LINKS.superGlueGel,
  },
];

const BOX_EXTRAS = [
  {
    name: 'Fresh AAA / AA / CR2032 Batteries',
    note: 'Many kits ship without batteries. Always check your manual voltage (3V–4.5V cells or coin cell) and store coin batteries safely away from children.',
    amazonUrl: TOOLKIT_LINKS.aaaBatteries,
  },
  {
    name: 'Standard 5V USB-C Cable',
    note: 'Newer Type-C miniature houses often require a standard 5V USB-A-to-USB-C cable and wall adapter.',
    amazonUrl: TOOLKIT_LINKS.usbCCable,
  },
  {
    name: 'Soft Dry Watercolor / Makeup Brush',
    note: 'Safest way to lift dust off tiny paper books, garlands, and glued props without using high-pressure compressed air (Fix 25).',
    amazonUrl: TOOLKIT_LINKS.dustingBrush,
  },
  {
    name: 'Clear Acrylic Dust Display Case',
    note: 'Protects finished book nooks and open room boxes from dust and accidental bumps; wipe with dry microfiber only.',
    amazonUrl: TOOLKIT_LINKS.acrylicDisplayCase,
  },
];

export default function ToolkitPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-950 via-[#122b22] to-rose-950 text-stone-100 flex flex-col relative">
      {/* SUBTLE FESTIVE GARDEN SPARKLE GRID */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-15 bg-[radial-gradient(#fde68a_1px,transparent_1px)] [background-size:26px_26px]"
      />

      {/* STICKY RETURN NAV */}
      <header className="sticky top-0 z-40 bg-emerald-950/95 backdrop-blur-md border-b border-amber-400/30 text-emerald-50 text-xs sm:text-sm shadow-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="font-extrabold text-amber-300 hover:text-white transition-colors inline-flex items-center gap-1.5"
          >
            <span aria-hidden="true">🎄</span>
            <span>CraftsAndKits.com</span>
          </Link>

          <nav aria-label="Toolkit navigation" className="flex items-center gap-4 sm:gap-6 font-semibold">
            <a href="#gift-bundles" className="hidden sm:inline hover:text-amber-300 transition-colors">
              Gift Bundles
            </a>
            <a href="#starter-tools" className="hidden sm:inline hover:text-amber-300 transition-colors">
              9 Tools
            </a>
            <a href="#safe-glues" className="hidden sm:inline hover:text-amber-300 transition-colors">
              Safe Glues
            </a>
            <Link href="/deals" className="hover:text-amber-300 transition-colors">
              Deals Hub
            </Link>
            <a
              href={TOOLKIT_LINKS.gumroadSale}
              target="_blank"
              rel="noopener"
              className="bg-amber-300 hover:bg-amber-200 text-emerald-950 font-extrabold px-3.5 py-2 rounded-lg text-xs sm:text-sm transition-colors"
            >
              Get Rescue Handbook ({TOOLKIT_LINKS.handbookPrice})
            </a>
          </nav>
        </div>
      </header>

      {/* HERO BANNER */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-900 via-green-900 to-rose-900 text-white border-b-4 border-amber-400/80 py-14 md:py-16 px-4">
        <div className="relative max-w-4xl mx-auto text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-2xl sm:text-3xl mb-1" aria-hidden="true">
            <span>🌲</span>
            <span>🎄</span>
            <span>🎁</span>
            <span>🎄</span>
            <span>🌲</span>
          </div>

          <span className="inline-block bg-amber-300 text-emerald-950 text-xs font-extrabold uppercase tracking-wider px-4 py-1.5 rounded-full shadow">
            Christmas 2026 Workbench Prep • The Miniature Maker&apos;s Rescue Handbook
          </span>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-amber-100">
            The Miniature Maker&apos;s Christmas Starter Toolkit &amp; Safe Glue Guide
          </h1>

          <p className="text-emerald-100 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Prep your workbench before unwrapping holiday kits or gifting a miniature build—featuring curated tool bundles, the 9 essential tools, and safe adhesive pairings from Rashy Michaels&apos;{' '}
            <strong className="text-amber-200">Illustrated Rescue Handbook</strong> (Instant PDF • {TOOLKIT_LINKS.handbookPrice}).
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href="#gift-bundles"
              className="bg-amber-300 hover:bg-amber-200 text-emerald-950 font-extrabold py-3 px-6 rounded-xl text-sm transition-transform hover:scale-105 shadow-lg"
            >
              Explore Gift Bundles ↓
            </a>
            <a
              href="#starter-tools"
              className="bg-rose-600 hover:bg-rose-500 border border-amber-200/40 text-white font-bold py-3 px-6 rounded-xl text-sm transition-transform hover:scale-105 shadow-lg"
            >
              Jump to 9 Starter Tools ↓
            </a>
            <a
              href="#safe-glues"
              className="bg-emerald-950/70 hover:bg-emerald-950 border border-amber-300/40 text-amber-100 font-bold py-3 px-6 rounded-xl text-sm transition-colors"
            >
              Jump to Safe Glue Matrix ↓
            </a>
          </div>
        </div>
      </section>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 relative z-10">
        {/* MANDATORY AMAZON ASSOCIATES DISCLOSURE */}
        <aside
          aria-label="Affiliate disclosure"
          className="bg-emerald-950/90 border-l-4 border-amber-400 border-y border-r border-y-emerald-700/70 border-r-emerald-700/70 rounded-r-2xl p-4 sm:p-5 text-xs sm:text-sm text-emerald-100/90 shadow-md"
        >
          <strong className="text-amber-300">Affiliate Disclosure:</strong> As an Amazon Associate I earn from qualifying purchases. Clicking an Amazon button below checks live availability and pricing directly on Amazon at no extra cost to you. Always verify product specifications and read adhesive safety labels before use.
        </aside>

        {/* THE CHRISTMAS MINIATURE BUILDER'S GIFT KIT (BUNDLES) */}
        <section id="gift-bundles" className="scroll-mt-20">
          <div className="mb-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-amber-300 mb-1.5">
              🎁 Complete Holiday Workbench Bundles
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-amber-100">
              The Perfect Gift for Someone Who Loves Miniature Building
            </h2>
            <p className="text-sm sm:text-base text-emerald-100/85 mt-1.5 max-w-3xl">
              Gifting a miniature kit this Christmas? Pair it with a complementary tool bundle so the builder has key bench essentials ready on Christmas morning.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GIFT_BUNDLES.map((bundle) => (
              <div
                key={bundle.title}
                className="relative bg-gradient-to-b from-emerald-900/95 to-emerald-950 rounded-3xl border-2 border-amber-400/70 p-6 shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md bg-amber-400 text-emerald-950">
                      {bundle.badge}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-amber-100 mb-1.5">
                    {bundle.title}
                  </h3>

                  <p className="text-xs font-semibold text-rose-300 mb-4">
                    {bundle.targetAudience}
                  </p>

                  <div className="bg-emerald-950/80 border border-amber-400/25 rounded-2xl p-4 mb-4">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300 mb-2">
                      Included Supplies &amp; Tools:
                    </p>
                    <ul className="space-y-1.5 text-xs text-emerald-50">
                      {bundle.includedItems.map((item) => (
                        <li key={item} className="flex items-start gap-1.5">
                          <span className="text-amber-300 shrink-0">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="text-xs text-emerald-100/85 leading-relaxed mb-4">
                    <strong className="text-amber-200">Why It Works:</strong> {bundle.whyItWorks}
                  </p>
                </div>

                <div className="pt-3 border-t border-emerald-800/80">
                  {bundle.amazonUrl ? (
                    <a
                      href={bundle.amazonUrl}
                      target="_blank"
                      rel="sponsored noopener"
                      className="block w-full text-center bg-amber-300 hover:bg-amber-200 text-emerald-950 font-extrabold py-3 px-4 rounded-xl text-xs sm:text-sm transition-colors shadow"
                    >
                      Check Bundle Supplies on Amazon 🎁 ↗
                    </a>
                  ) : (
                    <a
                      href="#starter-tools"
                      className="block w-full text-center bg-rose-600 hover:bg-rose-500 text-white font-extrabold py-3 px-4 rounded-xl text-xs sm:text-sm transition-colors shadow"
                    >
                      Shop Individual Tools Below ↓
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 1: THE 9 STARTER MINIATURE TOOLS */}
        <section id="starter-tools" className="scroll-mt-20">
          <div className="mb-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-amber-300 mb-1.5">
              🎄 Handbook Module 1 • Essential Bench Setup
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-amber-100">
              The 9 Essential Starter Tools
            </h2>
            <p className="text-sm sm:text-base text-emerald-100/85 mt-1.5 max-w-3xl">
              You do not need a cluttered workshop. These nine compact tools handle clean laser-bridge cutting, tight-slot sanding, micro-gluing, scale verification, and LED plug seating across book nooks and holiday villages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STARTER_TOOLS.map((tool) => (
              <div
                key={tool.num}
                className="relative bg-gradient-to-b from-emerald-900/95 to-emerald-950 rounded-3xl border-2 border-amber-400/60 p-6 shadow-xl hover:border-amber-300 transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* TOOL PHOTOGRAPH */}
                  <div className="mb-4 h-44 w-full rounded-2xl overflow-hidden bg-emerald-950/90 border border-amber-400/30 flex items-center justify-center">
                    {tool.imageUrl ? (
                      <img
                        src={tool.imageUrl}
                        alt={tool.name}
                        loading="lazy"
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="text-center px-4 text-xs text-emerald-200/75">
                        <div className="text-2xl mb-1" aria-hidden="true">🛠️</div>
                        <div className="font-bold text-amber-200">{tool.name}</div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-amber-300 text-emerald-950 font-mono font-extrabold text-xs">
                      {tool.num}
                    </span>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-200 bg-emerald-950 border border-amber-400/40 px-2.5 py-1 rounded-md">
                      {tool.fixRef}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-amber-100 leading-snug mb-2">
                    {tool.name}
                  </h3>

                  <p className="text-sm text-emerald-50/90 leading-relaxed mb-3">
                    {tool.role}
                  </p>

                  <p className="text-xs text-emerald-100/85 bg-emerald-950/80 border border-amber-400/25 rounded-xl p-3 leading-relaxed mb-4">
                    <strong className="text-amber-300">Buying Tip:</strong> {tool.buyingTip}
                  </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-emerald-800/80">
                  {tool.reviewSlug && (
                    <Link
                      href={tool.reviewSlug}
                      className="block text-xs font-bold text-amber-300 underline hover:text-white mb-2"
                    >
                      Read Our Nipper Comparison →
                    </Link>
                  )}

                  {tool.amazonUrl ? (
                    <a
                      href={tool.amazonUrl}
                      target="_blank"
                      rel="sponsored noopener"
                      className="block w-full text-center bg-amber-300 hover:bg-amber-200 text-emerald-950 font-extrabold py-2.5 px-4 rounded-xl text-sm transition-colors shadow"
                    >
                      Check Price &amp; Buy on Amazon 🎁 ↗
                    </a>
                  ) : (
                    <p className="text-xs text-emerald-200/70 italic">
                      Available at most craft shops or via Amazon search.
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 2: SAFE GLUES & ADHESIVE MATRIX */}
        <section id="safe-glues" className="scroll-mt-20">
          <div className="mb-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-amber-300 mb-1.5">
              🌲 Handbook Module 3 • Fix 09 Compatibility Matrix
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-amber-100">
              Safe Glues by Material (No Fogged Windows)
            </h2>
            <p className="text-sm sm:text-base text-emerald-100/85 mt-1.5 max-w-3xl">
              Match your adhesive to the material you are bonding—and always follow the grab time, cure time, and ventilation directions on the manufacturer&apos;s bottle.
            </p>
          </div>

          <div className="space-y-4">
            {SAFE_GLUES.map((glue) => (
              <div
                key={glue.name}
                className={`rounded-2xl p-6 border-2 shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-5 ${
                  glue.isWarning
                    ? 'bg-rose-950/90 border-rose-400/70 text-rose-50'
                    : 'bg-emerald-950/90 border-amber-400/50 text-emerald-50'
                }`}
              >
                <div className="space-y-2 lg:max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3
                      className={`font-serif text-lg font-bold ${
                        glue.isWarning ? 'text-rose-200' : 'text-amber-200'
                      }`}
                    >
                      {glue.isWarning ? '⚠️ ' : '🌿 '}
                      {glue.name}
                    </h3>
                    <span
                      className={`text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-md ${
                        glue.isWarning
                          ? 'bg-rose-600 text-white'
                          : 'bg-amber-300 text-emerald-950'
                      }`}
                    >
                      {glue.fixRef}
                    </span>
                  </div>

                  <p className="text-sm text-emerald-50/90">
                    <strong className="text-amber-200">Best For:</strong> {glue.bestFor}
                  </p>

                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      glue.isWarning ? 'text-rose-200 font-semibold' : 'text-emerald-100/80'
                    }`}
                  >
                    <strong>Workshop Note:</strong> {glue.caution}
                  </p>
                </div>

                {glue.amazonUrl && (
                  <div className="flex-shrink-0 lg:w-60">
                    <a
                      href={glue.amazonUrl}
                      target="_blank"
                      rel="sponsored noopener"
                      className="block w-full text-center bg-amber-300 hover:bg-amber-200 text-emerald-950 font-extrabold py-3 px-4 rounded-xl text-sm transition-colors shadow"
                    >
                      Check Options on Amazon 🎁 ↗
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-5 bg-emerald-950/90 rounded-2xl border-l-4 border-amber-400 border-y border-r border-y-emerald-800 border-r-emerald-800 p-5 text-sm text-emerald-100">
            <strong className="text-amber-300">Clear Window Safety Rule:</strong> Before gluing any clear storefront window or greenhouse pane with a clear flexible craft adhesive, place one pinpoint test dot on a scrap corner of the exact same plastic sheet and wait 10 minutes to verify zero clouding.
          </div>
        </section>

        {/* SECTION 3: OFTEN NOT INCLUDED IN THE KIT BOX */}
        <section aria-labelledby="box-extras-heading">
          <div className="mb-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-amber-300 mb-1.5">
              🎁 Handbook Fixes 02, 21 &amp; 25
            </p>
            <h2
              id="box-extras-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-amber-100"
            >
              4 Supplies Often Missing From Holiday Kit Boxes
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {BOX_EXTRAS.map((extra) => (
              <div
                key={extra.name}
                className="bg-emerald-950/90 rounded-2xl border-2 border-amber-400/50 p-5 shadow-lg flex flex-col justify-between gap-4"
              >
                <div>
                  <h3 className="font-serif text-base font-bold text-amber-200 mb-1.5">
                    🎄 {extra.name}
                  </h3>
                  <p className="text-sm text-emerald-100/85 leading-relaxed">{extra.note}</p>
                </div>

                {extra.amazonUrl && (
                  <a
                    href={extra.amazonUrl}
                    target="_blank"
                    rel="sponsored noopener"
                    className="inline-block text-center bg-amber-300 hover:bg-amber-200 text-emerald-950 font-extrabold py-2.5 px-4 rounded-xl text-sm transition-colors"
                  >
                    Check Current Options on Amazon 🎁 ↗
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: RESCUE HANDBOOK & DEALS CROSS-LINK */}
        <section className="bg-gradient-to-r from-emerald-900 via-emerald-950 to-rose-900 text-white rounded-3xl border-4 border-amber-400/80 p-7 sm:p-10 shadow-2xl">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2.5 lg:max-w-2xl">
              <span className="inline-block bg-amber-300 text-emerald-950 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
                🎅 Already Purchased Your Miniature Kit?
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-tight text-amber-100">
                The Miniature Maker&apos;s Rescue Handbook ({TOOLKIT_LINKS.handbookPrice} Instant PDF)
              </h2>
              <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
                Already purchased your miniature kit? Get our illustrated guide for {TOOLKIT_LINKS.handbookPrice} to avoid common assembly mistakes—featuring 25 numbered workshop fixes, printable desk charts, safe glue guidance, and step-by-step troubleshooting tips.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto flex-shrink-0">
              <a
                href={TOOLKIT_LINKS.gumroadSale}
                target="_blank"
                rel="noopener"
                className="text-center bg-amber-300 hover:bg-amber-200 text-emerald-950 font-extrabold py-3.5 px-7 rounded-xl text-sm sm:text-base transition-transform hover:scale-105"
              >
                Get Rescue Handbook ({TOOLKIT_LINKS.handbookPrice}) 🎁 ↗
              </a>
              <Link
                href="/deals"
                className="text-center bg-rose-600 hover:bg-rose-500 border border-amber-200/40 text-white font-bold py-3 px-7 rounded-xl text-sm transition-colors"
              >
                Browse Christmas Deals Hub →
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-emerald-950 text-emerald-200/80 border-t border-amber-400/30 py-8 px-4 text-xs sm:text-sm relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p>
            🎄 © {new Date().getFullYear()} Rashy Michaels • <strong className="text-amber-300">CraftsAndKits.com</strong>
          </p>
          <div className="flex items-center gap-5 font-semibold">
            <Link href="/" className="hover:text-amber-300 transition-colors">
              ← CraftsAndKits.com
            </Link>
            <Link href="/deals" className="hover:text-amber-300 transition-colors">
              Deals Hub
            </Link>
            <a
              href={TOOLKIT_LINKS.gumroadSale}
              target="_blank"
              rel="noopener"
              className="hover:text-amber-300 transition-colors"
            >
              Rescue Handbook ({TOOLKIT_LINKS.handbookPrice})
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
