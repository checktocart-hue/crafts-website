"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Wrench,
  Lightbulb,
  Scissors,
  Droplets,
  Puzzle,
  PackageX,
  Cpu,
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
  BookOpen,
  ArrowRight,
} from "lucide-react";

type CategoryId =
  | "lighting"
  | "wood-tabs"
  | "glue-windows"
  | "fit-alignment"
  | "missing-parts"
  | "metal-models";

interface SymptomFix {
  id: string;
  label: string;
  likelyCause: string;
  steps: string[];
  toolsNeeded: string[];
  avoidThis: string;
  relatedGuide: {
    label: string;
    href: string;
  };
}

interface CategoryData {
  id: CategoryId;
  label: string;
  shortDesc: string;
  symptoms: SymptomFix[];
}

const CATEGORIES: CategoryData[] = [
  {
    id: "lighting",
    label: "LED Lights & Wiring",
    shortDesc: "Dead lights, flickering, touch switch issues",
    symptoms: [
      {
        id: "led-dead",
        label: "Lights won't turn on at all",
        likelyCause:
          "Reversed polarity (+ and - swapped), weak AAA batteries, or a loose twist-splice inside the battery box.",
        steps: [
          "Test with brand-new alkaline batteries (avoid partially drained or rechargeable 1.2V cells while diagnosing).",
          "Inspect the battery box switch and touch-sensor pads to confirm the metal contact isn't bent flat.",
          "Untwist the wire splice, strip 5 mm of fresh copper, and briefly touch the leads in reverse—LEDs are polarity-sensitive and won't light backwards.",
        ],
        toolsNeeded: ["Fresh AAA batteries", "Wire stripper or #11 blade", "Electrical tape"],
        avoidThis:
          "Never glue the roof or back panel shut until the LEDs stay lit cleanly for 60 seconds after gentle tapping.",
        relatedGuide: {
          label: "Read Full Miniature Lights Troubleshooting Guide",
          href: "/blog/miniature-lights-troubleshooting-guide",
        },
      },
      {
        id: "led-flicker",
        label: "Lights flicker or cut out when moved",
        likelyCause:
          "Loose wire twist, pinched copper strand between MDF walls, or a hairline break near the battery pack exit.",
        steps: [
          "Gently wiggle each wire section one inch at a time while powered on to isolate the exact loose spot.",
          "Re-twist bare copper strands tightly in a clockwise spiral, fold flat, and wrap with a tiny strip of electrical tape or heat-shrink tubing.",
          "Check wall corners and sand a shallow 1 mm notch where the wire passes through so MDF edges don't shear the insulation.",
        ],
        toolsNeeded: ["Fine sandpaper (400 grit)", "Electrical tape", "Tweezers"],
        avoidThis:
          "Don't tape over loose, untwisted wires—the vibration of sliding the book nook onto a shelf will break contact again.",
        relatedGuide: {
          label: "Read Full Miniature Lights Troubleshooting Guide",
          href: "/blog/miniature-lights-troubleshooting-guide",
        },
      },
      {
        id: "led-touch",
        label: "Touch switch isn't responding through the wall",
        likelyCause:
          "Air gap between the copper sensor pad and the outer wooden panel, or glue buildup blocking capacitance.",
        steps: [
          "Confirm the touch-sensor PCB is mounted flush against the inside of the front wall with zero air gap.",
          "Remove thick foam tape or dried glue blobs sitting between the sensor ring and the wood.",
          "Press the pad firmly against the wood using a thin strip of clear tape over the back of the board.",
        ],
        toolsNeeded: ["Clear tape", "Craft knife (to clear dried glue)"],
        avoidThis:
          "Avoid gluing directly over the metal touch ring—most thick craft glues weaken touch sensitivity.",
        relatedGuide: {
          label: "Read Full Miniature Lights Troubleshooting Guide",
          href: "/blog/miniature-lights-troubleshooting-guide",
        },
      },
    ],
  },
  {
    id: "wood-tabs",
    label: "Snapped Tabs & Broken Wood",
    shortDesc: "Broken snap-fit tabs, cracked MDF walls",
    symptoms: [
      {
        id: "tab-snapped",
        label: "A snap-fit wooden tab broke off completely",
        likelyCause:
          "Tight laser-cut tolerance forced without sanding, or pushing the piece out before scoring the fret bridge.",
        steps: [
          "Dry-fit the two panels together to confirm they sit flush even without the broken tab.",
          "Glue the broken tab back onto its edge with thick PVA tacky glue if you still have it, OR skip the tab and reinforce the inside hidden corner.",
          "Cut a tiny 8 mm × 8 mm L-brace from leftover scrap wood fret and glue it behind the interior joint for stronger-than-original support.",
        ],
        toolsNeeded: ["Thick PVA tacky glue", "Scrap wood fret", "Fine tweezers"],
        avoidThis:
          "Don't flood the joint with runny superglue—it makes brittle MDF crumble further if you need to adjust alignment.",
        relatedGuide: {
          label: "See Recommended Glues for MDF & Wood",
          href: "/tools/adhesive-selector",
        },
      },
      {
        id: "panel-cracked",
        label: "A thin wooden wall or arch cracked in half",
        likelyCause:
          "Cross-grain stress on narrow laser-cut strips (common on window frames, arches, and railings).",
        steps: [
          "Lay wax paper or a silicone mat flat on your desk so the piece doesn't glue itself to the table.",
          "Apply a pinpoint dot of thick PVA glue into the crack using a toothpick and press the edges flush.",
          "Glue a razor-thin strip of matching paper or scrap wood along the invisible back side once dry to bridge the break.",
        ],
        toolsNeeded: ["Toothpick", "Thick PVA glue", "Wax paper or cutting mat"],
        avoidThis:
          "Don't try to hold a hairline arch together in mid-air while it dries—gravity will pull it crooked.",
        relatedGuide: {
          label: "Read Best Glue for Miniature House Kits",
          href: "/blog/best-glue-for-miniatures-guide",
        },
      },
    ],
  },
  {
    id: "glue-windows",
    label: "Glue & Window Disasters",
    shortDesc: "Fogged acrylic, warped MDF, wrinkled paper",
    symptoms: [
      {
        id: "window-fogged",
        label: "Clear acrylic window turned cloudy or frosted",
        likelyCause:
          "Cyanoacrylate (superglue) fumes reacted with moisture during curing, or adhesive smeared onto the pane.",
        steps: [
          "Check first that you actually peeled the protective film off both sides of the acrylic sheet—many 'fogged' windows still have film on them.",
          "If it is superglue haze on thick acrylic, gently buff with a cotton swab and a tiny dab of non-gel toothpaste or plastic polish.",
          "If the pane is thin acetate and permanently frosted, trace it onto clear food-packaging plastic (bakery clamshell) and re-glue with non-fogging canopy or clear PVA glue.",
        ],
        toolsNeeded: ["Cotton swab", "Clear packaging plastic (replacement)", "Canopy or clear PVA glue"],
        avoidThis:
          "Never use acetone or nail polish remover on clear plastic—it melts acrylic instantly into an opaque white smudge.",
        relatedGuide: {
          label: "Open the Miniature Adhesive Selector",
          href: "/tools/adhesive-selector",
        },
      },
      {
        id: "paper-wrinkled",
        label: "Wallpaper or printed paper bubbled and wrinkled",
        likelyCause:
          "Watery white glue soaked into thin paper fibers, causing uneven expansion.",
        steps: [
          "While still slightly damp, lay a clean sheet of scrap paper over the wallpaper and burnish outward from the center using a plastic gift card.",
          "If already dried with air pockets, prick the edge of the bubble with a pin, slip a tiny dot of thick tacky glue underneath, and press flat under a heavy book.",
          "For remaining sheets, switch to an acid-free glue stick or an ultra-thin scraped coat of Bearly Art / tacky PVA glue.",
        ],
        toolsNeeded: ["Plastic card (burnisher)", "Sewing pin", "Low-moisture PVA or glue stick"],
        avoidThis:
          "Don't rub wet printed paper directly with your bare thumb—ink smears and wet paper pills quickly.",
        relatedGuide: {
          label: "Read Best Glue for Miniature House Kits",
          href: "/blog/best-glue-for-miniatures-guide",
        },
      },
      {
        id: "mdf-warped",
        label: "A thin wooden floor or wall panel warped",
        likelyCause:
          "Excess glue moisture on one side of thin 2.5–3 mm MDF, or humidity changes during storage.",
        steps: [
          "Lightly mist the concave (shrunken) side with a barely damp paper towel—do not soak it.",
          "Sandwich the panel between two sheets of dry paper towel under a stack of heavy hardcover books for 12–24 hours.",
          "Once flat, reinforce the underside with a straight scrap-wood batten strip glued edge-on.",
        ],
        toolsNeeded: ["Damp paper towel", "Heavy flat books", "Scrap wood strip"],
        avoidThis:
          "Never force a warped wall straight with glue alone—the tension will pop adjacent tabs loose overnight.",
        relatedGuide: {
          label: "Check the 9-Piece Starter Toolkit",
          href: "/toolkit",
        },
      },
    ],
  },
  {
    id: "fit-alignment",
    label: "Tight Fit & Alignment",
    shortDesc: "Tabs won't fit, roof gaps, crooked walls",
    symptoms: [
      {
        id: "tabs-tight",
        label: "Tabs won't slide into slots without forcing",
        likelyCause:
          "Slight humidity swelling in MDF, thick printed veneer, or laser kerf variation on budget kits.",
        steps: [
          "Stop pushing immediately—forcing a tight tab is the #1 cause of snapped walls.",
          "Pass a 400-grit sanding stick or emery board 3–4 light strokes across the thickness and side edges of the tab.",
          "Test-fit again; if it slides in with firm thumb pressure, you're done. If it becomes slightly loose, add one small dot of PVA glue.",
        ],
        toolsNeeded: ["400-grit sandpaper or nail file", "#11 hobby knife"],
        avoidThis:
          "Never hammer or whack MDF tabs with a heavy object—laser-cut MDF delaminates into papery layers under impact.",
        relatedGuide: {
          label: "View Essential Builder's Toolkit",
          href: "/toolkit",
        },
      },
      {
        id: "roof-gap",
        label: "Walls are slightly crooked or the roof leaves a gap",
        likelyCause:
          "One interior floor or partition tab didn't seat all the way down into its slot before gluing.",
        steps: [
          "Inspect every interior tab from the outside—even a 0.5 mm unseated floor tab tilts the outer shell by 2–3 mm at the roof.",
          "If the glue is still soft, nudge the unseated tab home and wrap two rubber bands around the entire box while it cures.",
          "If already cured solid, disguise a hairline roof gap with a thin strip of matching painted cardstock trim or moss foliage.",
        ],
        toolsNeeded: ["Rubber bands (clamping)", "Matching cardstock or craft moss"],
        avoidThis:
          "Don't glue the outer shell walls one by one without dry-fitting the roof first to verify squareness.",
        relatedGuide: {
          label: "Get the Free Pre-Build Checklist",
          href: "/free-checklist",
        },
      },
    ],
  },
  {
    id: "missing-parts",
    label: "Missing or Damaged Parts",
    shortDesc: "Lost beads, torn decals, missing wood sheet",
    symptoms: [
      {
        id: "missing-sheet",
        label: "A full wooden sheet or accessory bag is missing",
        likelyCause:
          "Factory packing error—common enough that major brands keep replacement-part desks.",
        steps: [
          "Double-check between instruction pages and inside the cardboard box flaps (thin acetate and sticker sheets hide there constantly).",
          "Take a clear photo of the box barcode, instruction inventory page, and circle the exact missing part codes (e.g., B14, C02).",
          "Contact the brand's replacement portal (Rolife/Robotime, Cutebee) or your Amazon seller—most ship free replacement sheets within 1–2 weeks.",
        ],
        toolsNeeded: ["Phone camera", "Order receipt / box barcode"],
        avoidThis:
          "Don't throw away the outer retail box or empty wood frames until the build is 100% finished—brands often ask for the batch code.",
        relatedGuide: {
          label: "Compare Reliable Beginner Book Nook Brands",
          href: "/blog/5-best-diy-book-nook-kits-beginners",
        },
      },
      {
        id: "lost-tiny-piece",
        label: "Dropped and lost a tiny prop or tore a paper cutout",
        likelyCause:
          "Tiny parts bounce off hard desks, or scissors slipped on micro-printed paper.",
        steps: [
          "Sweep the floor with a flashlight held flat against the ground—tiny parts cast a long shadow that makes them easy to spot.",
          "If a tiny wooden bracket is truly gone, trace the mirror-image part (or measure the slot) onto scrap wood fret and carve a replacement with a #11 blade.",
          "For torn miniature book covers or posters, reinforce the back with clear tape or print a scaled replacement using our Scale Calculator.",
        ],
        toolsNeeded: ["Flashlight", "#11 hobby knife", "Scrap wood fret"],
        avoidThis:
          "Don't vacuum the area until you've put a nylon sock or mesh over the vacuum nozzle first.",
        relatedGuide: {
          label: "Open the Miniature Scale Calculator",
          href: "/tools/scale-calculator",
        },
      },
    ],
  },
  {
    id: "metal-models",
    label: "3D Metal Models",
    shortDesc: "Snapped metal tabs, wobbly joints (Piececool/Metal Earth)",
    symptoms: [
      {
        id: "metal-tab-broke",
        label: "A metal fold tab snapped off after bending",
        likelyCause:
          "Metal fatigue from bending a tab back and forth more than twice.",
        steps: [
          "Align the two metal edges cleanly and hold them in position with fine ESD-15 tweezers.",
          "Apply a microscopic dot of gel superglue or B-7000 on the invisible inside seam using a toothpick.",
          "Hold steady for 20–30 seconds until tacked; wipe any visible bleed immediately before it cures.",
        ],
        toolsNeeded: ["ESD-15 fine tweezers", "Gel superglue or B-7000", "Toothpick"],
        avoidThis:
          "Never squeeze superglue straight from the nozzle onto shiny brass or steel—it floods the engraved detail.",
        relatedGuide: {
          label: "Read Piececool vs. Metal Earth Comparison",
          href: "/blog/piececool-vs-metal-earth-review",
        },
      },
      {
        id: "metal-wobbly",
        label: "Finished metal joint feels loose or rattles",
        likelyCause:
          "Tab was folded flat loosely instead of twisted 90 degrees or seated tight against the slot.",
        steps: [
          "Use flat-nose pliers or angled tweezers to gently push the metal seam together while twisting the internal tab a crisp 90 degrees.",
          "If the tab is visible on the exterior and must stay folded flat, press it tight against the surface with the flat side of your tweezers.",
          "For stubborn rattling panels, dab one tiny dot of clear B-7000 on the interior seam to lock it silently.",
        ],
        toolsNeeded: ["Flat-nose pliers", "Angled tweezers", "Clear B-7000"],
        avoidThis:
          "Don't over-twist thin brass tabs past 90 degrees—the tab root will shear right off.",
        relatedGuide: {
          label: "Read Piececool vs. Metal Earth Comparison",
          href: "/blog/piececool-vs-metal-earth-review",
        },
      },
    ],
  },
];

const CATEGORY_ICONS: Record<CategoryId, React.ReactNode> = {
  lighting: <Lightbulb size={18} />,
  "wood-tabs": <Scissors size={18} />,
  "glue-windows": <Droplets size={18} />,
  "fit-alignment": <Puzzle size={18} />,
  "missing-parts": <PackageX size={18} />,
  "metal-models": <Cpu size={18} />,
};

export default function TroubleshootingAssistant() {
  const [selectedCategoryId, setSelectedCategoryId] =
    useState<CategoryId>("lighting");
  const [selectedSymptomId, setSelectedSymptomId] = useState<string>("led-dead");

  const activeCategory =
    CATEGORIES.find((c) => c.id === selectedCategoryId) || CATEGORIES[0];
  const activeSymptom =
    activeCategory.symptoms.find((s) => s.id === selectedSymptomId) ||
    activeCategory.symptoms[0];

  const handleCategoryChange = (catId: CategoryId) => {
    setSelectedCategoryId(catId);
    const cat = CATEGORIES.find((c) => c.id === catId);
    if (cat && cat.symptoms.length > 0) {
      setSelectedSymptomId(cat.symptoms[0].id);
    }
  };

  const handleReset = () => {
    setSelectedCategoryId("lighting");
    setSelectedSymptomId("led-dead");
  };

  return (
    <div className="bg-white border-2 border-[#132238] rounded-2xl shadow-sm overflow-hidden font-sans">
      {/* HEADER */}
      <div className="bg-[#132238] px-6 py-4 border-b-2 border-[#C59B43] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Wrench className="text-[#C59B43]" size={20} />
          <h2 className="text-white font-bold text-base sm:text-lg tracking-tight">
            Interactive Miniature Troubleshooting Assistant
          </h2>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-[#F4E8CC] transition"
        >
          <RotateCcw size={14} />
          Reset
        </button>
      </div>

      <div className="p-6 md:p-8 space-y-6 bg-[#FAF6EE]/50">
        {/* STEP 1: PROBLEM CATEGORY */}
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#132238] mb-2.5">
            Step 1. What Went Wrong on Your Build?
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {CATEGORIES.map((cat) => {
              const active = cat.id === selectedCategoryId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`p-3.5 rounded-xl border text-left transition flex items-start gap-3 ${
                    active
                      ? "bg-[#132238] text-white border-[#C59B43] ring-1 ring-[#C59B43]"
                      : "bg-white text-gray-800 border-[#D9CEB8] hover:border-[#132238]"
                  }`}
                >
                  <span
                    className={`mt-0.5 shrink-0 ${
                      active ? "text-[#C59B43]" : "text-[#132238]"
                    }`}
                  >
                    {CATEGORY_ICONS[cat.id]}
                  </span>
                  <div>
                    <div className="font-bold text-sm leading-tight">
                      {cat.label}
                    </div>
                    <div
                      className={`text-xs mt-1 ${
                        active ? "text-[#F4E8CC]" : "text-gray-500"
                      }`}
                    >
                      {cat.shortDesc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* STEP 2: SPECIFIC SYMPTOM */}
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#132238] mb-2.5">
            Step 2. Pick the Exact Symptom
          </p>
          <div className="flex flex-wrap gap-2.5">
            {activeCategory.symptoms.map((sym) => {
              const active = sym.id === activeSymptom.id;
              return (
                <button
                  key={sym.id}
                  type="button"
                  onClick={() => setSelectedSymptomId(sym.id)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-bold border transition ${
                    active
                      ? "bg-[#C59B43] text-[#132238] border-[#132238]"
                      : "bg-white text-gray-800 border-[#D9CEB8] hover:border-[#132238]"
                  }`}
                >
                  {sym.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* STEP 3: RESCUE PLAN OUTPUT */}
        <div className="bg-[#132238] text-white rounded-xl p-6 border-2 border-[#C59B43] space-y-5">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#C59B43] mb-1">
              Recommended Workbench Rescue Plan
            </p>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
              {activeSymptom.label}
            </h3>
            <p className="text-sm text-slate-200 mt-2 leading-relaxed">
              <strong className="text-[#F4E8CC]">Most Likely Cause:</strong>{" "}
              {activeSymptom.likelyCause}
            </p>
          </div>

          {/* 3-STEP FIX */}
          <div className="bg-white/10 rounded-xl p-5 space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#F4E8CC]">
              Step-by-Step Fix
            </p>
            <ol className="space-y-2.5">
              {activeSymptom.steps.map((step, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-sm text-slate-100 leading-relaxed"
                >
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#C59B43] text-[#132238] font-extrabold text-xs shrink-0 mt-0.5">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* TOOLS NEEDED */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#F4E8CC] mr-1">
              Tools Helpful Here:
            </span>
            {activeSymptom.toolsNeeded.map((tool) => (
              <span
                key={tool}
                className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/10 border border-white/15 px-3 py-1 rounded-full text-slate-100"
              >
                <CheckCircle2 size={13} className="text-emerald-400" />
                {tool}
              </span>
            ))}
          </div>

          {/* WARNING */}
          <div className="bg-rose-950/70 border border-rose-400/40 rounded-lg p-4 flex items-start gap-3">
            <AlertTriangle
              size={18}
              className="text-amber-300 shrink-0 mt-0.5"
            />
            <p className="text-sm text-rose-50 leading-relaxed">
              <strong>Avoid This Mistake:</strong> {activeSymptom.avoidThis}
            </p>
          </div>

          {/* NEXT-STEP CTAs */}
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href={activeSymptom.relatedGuide.href}
              className="inline-flex items-center gap-1.5 bg-[#C59B43] hover:bg-[#d6ad54] text-[#132238] font-extrabold text-sm px-5 py-2.5 rounded-lg transition"
            >
              {activeSymptom.relatedGuide.label} <ArrowRight size={15} />
            </Link>
            <Link
              href="/handbook"
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white font-bold text-sm px-5 py-2.5 rounded-lg transition"
            >
              <BookOpen size={15} /> Get All 25 Illustrated Fixes ($12 Handbook)
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}