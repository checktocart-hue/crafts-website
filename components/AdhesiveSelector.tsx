"use client";

import { useState } from "react";
import Link from "next/link";
import { Droplets, AlertTriangle, CheckCircle2, RotateCcw } from "lucide-react";

type MaterialId =
  | "mdf-wood"
  | "paper-cardstock"
  | "clear-acrylic"
  | "plastic-resin"
  | "metal-wire"
  | "fabric-foliage";

interface MaterialOption {
  id: MaterialId;
  label: string;
  examples: string;
}

interface GlueRecommendation {
  primaryCategory: string;
  topPick: string;
  backupPick: string;
  setTime: string;
  applicationTip: string;
  warning: string;
}

const MATERIALS: MaterialOption[] = [
  {
    id: "mdf-wood",
    label: "MDF / Laser-Cut Wood",
    examples: "Book nook walls, tabs, basswood, plywood",
  },
  {
    id: "paper-cardstock",
    label: "Paper / Cardstock",
    examples: "Wallpaper, tiny books, posters, rugs",
  },
  {
    id: "clear-acrylic",
    label: "Clear Acrylic / Acetate",
    examples: "Windows, dust covers, glass display cases",
  },
  {
    id: "plastic-resin",
    label: "Plastic / Resin Props",
    examples: "Bottles, lamps, pre-colored figures",
  },
  {
    id: "metal-wire",
    label: "Metal / LED Wires",
    examples: "Brass fittings, hinges, copper LED leads",
  },
  {
    id: "fabric-foliage",
    label: "Fabric / Tissue Foliage",
    examples: "Curtains, pillows, moss, paper flowers",
  },
];

function getRecommendation(a: MaterialId, b: MaterialId): GlueRecommendation {
  const pair = [a, b].sort().join("+");

  // Anything involving clear acrylic/acetate MUST avoid CA superglue
  if (a === "clear-acrylic" || b === "clear-acrylic") {
    return {
      primaryCategory: "Non-Fogging Clear Craft / Canopy Glue",
      topPick: "Formula 560 Canopy Glue or Aleene's Clear Gel Tacky Glue",
      backupPick: "B-7000 Clear (apply sparingly with a toothpick)",
      setTime: "10–15 min tack · 2–4 hrs full cure",
      applicationTip:
        "Run a hairline bead along the window frame edge using a toothpick so squeeze-out never smears across the clear pane.",
      warning:
        "Never use cyanoacrylate (superglue) near clear acrylic or acetate—its fumes permanently frost and cloud the plastic.",
    };
  }

  // Wood + Wood
  if (pair === "mdf-wood+mdf-wood") {
    return {
      primaryCategory: "Thick PVA Tacky Glue or Wood Glue",
      topPick: "Aleene's Original Tacky Glue (Gold Bottle) or Titebond II",
      backupPick: "Bearly Art Precision Craft Glue",
      setTime: "5–10 min grab · 30–60 min structural set",
      applicationTip:
        "Dry-fit the snap-fit tabs first, apply a thin dot inside the slot (not flooded on top), and wipe any squeeze-out immediately with a damp cotton swab.",
      warning:
        "Avoid watery white school glue—excess moisture swells thin 2.5–3 mm MDF edges and causes panels to warp.",
    };
  }

  // Paper + Wood or Paper + Paper
  if (
    pair === "mdf-wood+paper-cardstock" ||
    pair === "paper-cardstock+paper-cardstock"
  ) {
    return {
      primaryCategory: "Low-Moisture Precision PVA / Tacky Glue",
      topPick: "Bearly Art Precision Craft Glue or Aleene's Fast Grab Tacky Glue",
      backupPick: "Acid-free glue stick (for large flat wallpaper sheets)",
      setTime: "2–5 min grab · 15–20 min dry",
      applicationTip:
        "Spread a razor-thin, even layer with a scrap card or silicone brush so wallpaper lays flat without bubbles or wrinkles.",
      warning:
        "Do not soak printed paper in wet PVA or solvent glue—it ripples thin paper and can bleed dark ink onto the front.",
    };
  }

  // Metal / Wire involved
  if (a === "metal-wire" || b === "metal-wire") {
    return {
      primaryCategory: "Flexible Clear Gel Adhesive (B-7000) or Gel Superglue",
      topPick: "B-7000 Clear Adhesive (fine metal tip)",
      backupPick: "Loctite Gel Control Superglue (away from clear windows)",
      setTime: "3–5 min tack (B-7000) · 20–30 sec (Gel CA)",
      applicationTip:
        "Test your LED circuit before gluing any wire down. Use tiny dots of B-7000 along interior corners to tack wires invisibly without damaging insulation.",
      warning:
        "Standard white PVA glue pops right off smooth metal and wire coatings once dry.",
    };
  }

  // Fabric / Foliage involved
  if (a === "fabric-foliage" || b === "fabric-foliage") {
    return {
      primaryCategory: "Fast-Grab Tacky PVA or Silicone Craft Glue",
      topPick: "Aleene's Fast Grab Tacky Glue",
      backupPick: "Beacon 3-in-1 (for stubborn synthetic flowers or ribbon)",
      setTime: "1–3 min grab · 20–30 min dry",
      applicationTip:
        "Use angled tweezers to dip just the stem or fabric hem into a tiny puddle of glue on scrap cardboard rather than squeezing the bottle directly onto the piece.",
      warning:
        "Runny superglue wicks straight through fabric and paper petals, leaving stiff, shiny dark stains.",
    };
  }

  // Plastic / Resin (to Wood, Paper, or Plastic)
  return {
    primaryCategory: "Clear Multi-Surface Gel Adhesive",
    topPick: "B-7000 Clear Adhesive or Beacon 3-in-1",
    backupPick: "Gel Superglue (for tiny non-clear resin props only)",
    setTime: "2–5 min tack · 1–2 hrs full bond",
    applicationTip:
      "Lightly scuff the underside of smooth plastic bases with 400-grit sandpaper before gluing so the adhesive gets a mechanical grip.",
    warning:
      "Regular wood glue will not hold smooth plastic bottles or resin props securely once the finished book nook is moved.",
  };
}

export default function AdhesiveSelector() {
  const [materialA, setMaterialA] = useState<MaterialId>("clear-acrylic");
  const [materialB, setMaterialB] = useState<MaterialId>("mdf-wood");

  const rec = getRecommendation(materialA, materialB);
  const labelA = MATERIALS.find((m) => m.id === materialA)?.label;
  const labelB = MATERIALS.find((m) => m.id === materialB)?.label;

  const handleReset = () => {
    setMaterialA("mdf-wood");
    setMaterialB("mdf-wood");
  };

  return (
    <div className="bg-white border-2 border-[#132238] rounded-2xl shadow-sm overflow-hidden font-sans">
      {/* HEADER */}
      <div className="bg-[#132238] px-6 py-4 border-b-2 border-[#C59B43] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Droplets className="text-[#C59B43]" size={20} />
          <h2 className="text-white font-bold text-base sm:text-lg tracking-tight">
            Interactive Adhesive Selector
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
        {/* MATERIAL PICKERS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#132238] mb-2.5">
              1. First Surface (Material A)
            </p>
            <div className="space-y-2">
              {MATERIALS.map((mat) => {
                const active = materialA === mat.id;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => setMaterialA(mat.id)}
                    className={`w-full p-3 rounded-xl border text-left transition ${
                      active
                        ? "bg-[#132238] text-white border-[#C59B43] ring-1 ring-[#C59B43]"
                        : "bg-white text-gray-800 border-[#D9CEB8] hover:border-[#132238]"
                    }`}
                  >
                    <div className="font-bold text-sm">{mat.label}</div>
                    <div
                      className={`text-xs mt-0.5 ${
                        active ? "text-[#F4E8CC]" : "text-gray-500"
                      }`}
                    >
                      {mat.examples}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#132238] mb-2.5">
              2. Second Surface (Material B)
            </p>
            <div className="space-y-2">
              {MATERIALS.map((mat) => {
                const active = materialB === mat.id;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => setMaterialB(mat.id)}
                    className={`w-full p-3 rounded-xl border text-left transition ${
                      active
                        ? "bg-[#132238] text-white border-[#C59B43] ring-1 ring-[#C59B43]"
                        : "bg-white text-gray-800 border-[#D9CEB8] hover:border-[#132238]"
                    }`}
                  >
                    <div className="font-bold text-sm">{mat.label}</div>
                    <div
                      className={`text-xs mt-0.5 ${
                        active ? "text-[#F4E8CC]" : "text-gray-500"
                      }`}
                    >
                      {mat.examples}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RESULT CARD */}
        <div className="bg-[#132238] text-white rounded-xl p-6 border-2 border-[#C59B43] space-y-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#C59B43] mb-1">
              Best Match for {labelA} + {labelB}
            </p>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
              {rec.primaryCategory}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="bg-white/10 rounded-lg p-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#F4E8CC] mb-1">
                Recommended Pick
              </div>
              <div className="font-bold text-white">{rec.topPick}</div>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#F4E8CC] mb-1">
                Backup Option &amp; Dry Time
              </div>
              <div className="font-semibold text-white">{rec.backupPick}</div>
              <div className="text-xs text-slate-300 mt-1">{rec.setTime}</div>
            </div>
          </div>

          <div className="bg-emerald-950/60 border border-emerald-500/40 rounded-lg p-4 flex items-start gap-3">
            <CheckCircle2
              size={18}
              className="text-emerald-400 shrink-0 mt-0.5"
            />
            <p className="text-sm text-emerald-50 leading-relaxed">
              <strong>Workbench Tip:</strong> {rec.applicationTip}
            </p>
          </div>

          <div className="bg-rose-950/70 border border-rose-400/40 rounded-lg p-4 flex items-start gap-3">
            <AlertTriangle
              size={18}
              className="text-amber-300 shrink-0 mt-0.5"
            />
            <p className="text-sm text-rose-50 leading-relaxed">
              <strong>What to Avoid:</strong> {rec.warning}
            </p>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/blog/best-glue-for-miniatures-guide"
              className="inline-flex items-center bg-[#C59B43] hover:bg-[#d6ad54] text-[#132238] font-extrabold text-sm px-5 py-2.5 rounded-lg transition"
            >
              Read Full Tested Glue Guide &rarr;
            </Link>
            <Link
              href="/toolkit"
              className="inline-flex items-center bg-white/10 hover:bg-white/20 text-white font-bold text-sm px-5 py-2.5 rounded-lg transition"
            >
              See 9-Piece Starter Toolkit
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}