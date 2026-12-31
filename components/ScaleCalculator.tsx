"use client";

import { useState } from "react";
import { ArrowLeftRight, Ruler, RotateCcw } from "lucide-react";

type Unit = "mm" | "cm" | "m" | "in" | "ft";
type Direction = "real-to-mini" | "mini-to-real";

const UNIT_TO_MM: Record<Unit, number> = {
  mm: 1,
  cm: 10,
  m: 1000,
  in: 25.4,
  ft: 304.8,
};

const UNIT_LABELS: Record<Unit, string> = {
  mm: "Millimeters (mm)",
  cm: "Centimeters (cm)",
  m: "Meters (m)",
  in: "Inches (in)",
  ft: "Feet (ft)",
};

const PRESET_SCALES = [
  { ratio: 6, label: "1:6", note: "Playscale / Fashion Doll" },
  { ratio: 12, label: "1:12", note: "Classic Dollhouse" },
  { ratio: 16, label: "1:16", note: "Larger DIY Kits" },
  { ratio: 20, label: "1:20", note: "Book Nooks (Rolife)" },
  { ratio: 24, label: "1:24", note: "Half-Scale / Mini Houses" },
  { ratio: 48, label: "1:48", note: "Quarter-Scale" },
  { ratio: 144, label: "1:144", note: "Micro Dollhouse" },
];

const OBJECT_PRESETS = [
  { label: "Standard Door (80 in)", value: "80", unit: "in" as Unit },
  { label: "Ceiling Height (96 in)", value: "96", unit: "in" as Unit },
  { label: "Dining Table (30 in)", value: "30", unit: "in" as Unit },
  { label: "Bookshelf (180 cm)", value: "180", unit: "cm" as Unit },
  { label: "Adult Height (170 cm)", value: "170", unit: "cm" as Unit },
];

function formatNumber(val: number): string {
  if (!Number.isFinite(val) || val === 0) return "0";
  if (val >= 100) return val.toFixed(1).replace(/\.0$/, "");
  if (val >= 10) return val.toFixed(2).replace(/\.?0+$/, "");
  return val.toFixed(3).replace(/\.?0+$/, "");
}

export default function ScaleCalculator() {
  const [direction, setDirection] = useState<Direction>("real-to-mini");
  const [inputValue, setInputValue] = useState<string>("80");
  const [inputUnit, setInputUnit] = useState<Unit>("in");
  const [selectedScale, setSelectedScale] = useState<number>(24);
  const [isCustomScale, setIsCustomScale] = useState<boolean>(false);
  const [customScaleValue, setCustomScaleValue] = useState<string>("32");

  const parsedInput = parseFloat(inputValue);
  const activeScale = isCustomScale
    ? parseFloat(customScaleValue)
    : selectedScale;

  const isValid =
    Number.isFinite(parsedInput) &&
    parsedInput > 0 &&
    Number.isFinite(activeScale) &&
    activeScale > 0;

  // Convert input to mm, apply scale, then convert to all target units
  const inputInMm = isValid ? parsedInput * UNIT_TO_MM[inputUnit] : 0;
  const resultInMm = isValid
    ? direction === "real-to-mini"
      ? inputInMm / activeScale
      : inputInMm * activeScale
    : 0;

  const results = {
    mm: resultInMm,
    cm: resultInMm / 10,
    in: resultInMm / 25.4,
    ft: resultInMm / 304.8,
    m: resultInMm / 1000,
  };

  const handleSwapDirection = () => {
    setDirection((prev) =>
      prev === "real-to-mini" ? "mini-to-real" : "real-to-mini"
    );
  };

  const handlePresetObject = (value: string, unit: Unit) => {
    setDirection("real-to-mini");
    setInputValue(value);
    setInputUnit(unit);
  };

  const handleReset = () => {
    setDirection("real-to-mini");
    setInputValue("80");
    setInputUnit("in");
    setSelectedScale(24);
    setIsCustomScale(false);
  };

  return (
    <div className="bg-white border-2 border-[#132238] rounded-2xl shadow-sm overflow-hidden font-sans">
      {/* HEADER */}
      <div className="bg-[#132238] px-6 py-4 border-b-2 border-[#C59B43] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Ruler className="text-[#C59B43]" size={20} />
          <h2 className="text-white font-bold text-base sm:text-lg tracking-tight">
            Interactive Scale Converter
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
        {/* DIRECTION TOGGLE */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            type="button"
            onClick={() => setDirection("real-to-mini")}
            className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold border transition ${
              direction === "real-to-mini"
                ? "bg-[#132238] text-white border-[#132238]"
                : "bg-white text-gray-700 border-[#D9CEB8] hover:border-gray-900"
            }`}
          >
            Real-World &rarr; Miniature Size
          </button>

          <button
            type="button"
            onClick={handleSwapDirection}
            aria-label="Swap conversion direction"
            className="self-center p-2.5 rounded-full bg-white border border-[#D9CEB8] text-[#132238] hover:bg-[#F4E8CC] transition"
          >
            <ArrowLeftRight size={16} />
          </button>

          <button
            type="button"
            onClick={() => setDirection("mini-to-real")}
            className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold border transition ${
              direction === "mini-to-real"
                ? "bg-[#132238] text-white border-[#132238]"
                : "bg-white text-gray-700 border-[#D9CEB8] hover:border-gray-900"
            }`}
          >
            Miniature &rarr; Real-World Size
          </button>
        </div>

        {/* SCALE SELECTOR */}
        <div>
          <label className="block text-xs font-extrabold uppercase tracking-wider text-[#132238] mb-2.5">
            1. Choose Your Miniature Scale
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {PRESET_SCALES.map((s) => {
              const active = !isCustomScale && selectedScale === s.ratio;
              return (
                <button
                  key={s.ratio}
                  type="button"
                  onClick={() => {
                    setIsCustomScale(false);
                    setSelectedScale(s.ratio);
                  }}
                  className={`p-3 rounded-xl border text-left transition ${
                    active
                      ? "bg-[#132238] text-white border-[#C59B43] ring-1 ring-[#C59B43]"
                      : "bg-white text-gray-800 border-[#D9CEB8] hover:border-[#132238]"
                  }`}
                >
                  <div className="font-extrabold text-base leading-tight">
                    {s.label}
                  </div>
                  <div
                    className={`text-[11px] mt-0.5 ${
                      active ? "text-[#F4E8CC]" : "text-gray-500"
                    }`}
                  >
                    {s.note}
                  </div>
                </button>
              );
            })}

            {/* CUSTOM SCALE BUTTON */}
            <button
              type="button"
              onClick={() => setIsCustomScale(true)}
              className={`p-3 rounded-xl border text-left transition ${
                isCustomScale
                  ? "bg-[#132238] text-white border-[#C59B43] ring-1 ring-[#C59B43]"
                  : "bg-white text-gray-800 border-[#D9CEB8] hover:border-[#132238]"
              }`}
            >
              <div className="font-extrabold text-base leading-tight">
                Custom
              </div>
              <div
                className={`text-[11px] mt-0.5 ${
                  isCustomScale ? "text-[#F4E8CC]" : "text-gray-500"
                }`}
              >
                Enter 1:N ratio
              </div>
            </button>
          </div>

          {isCustomScale && (
            <div className="mt-3 flex items-center gap-2 max-w-xs">
              <span className="font-bold text-[#132238] text-sm">1 :</span>
              <input
                type="number"
                min="1"
                step="any"
                aria-label="Custom scale denominator"
                value={customScaleValue}
                onChange={(e) => setCustomScaleValue(e.target.value)}
                placeholder="e.g. 32 or 87"
                className="w-full border border-[#D9CEB8] bg-white rounded-lg px-3 py-2 text-sm font-bold text-gray-900 focus:outline-none focus:border-[#132238]"
              />
            </div>
          )}
        </div>

        {/* MEASUREMENT INPUT */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label
              htmlFor="scale-measurement-input"
              className="block text-xs font-extrabold uppercase tracking-wider text-[#132238] mb-2"
            >
              2. Enter{" "}
              {direction === "real-to-mini"
                ? "Real-World Measurement"
                : "Miniature Measurement"}
            </label>
            <input
              id="scale-measurement-input"
              type="number"
              min="0"
              step="any"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter a number..."
              className="w-full border border-[#D9CEB8] bg-white rounded-xl px-4 py-3 text-lg font-bold text-gray-900 focus:outline-none focus:border-[#132238]"
            />
          </div>

          <div>
            <label
              htmlFor="scale-unit-select"
              className="block text-xs font-extrabold uppercase tracking-wider text-[#132238] mb-2"
            >
              Unit
            </label>
            <select
              id="scale-unit-select"
              value={inputUnit}
              onChange={(e) => setInputUnit(e.target.value as Unit)}
              className="w-full border border-[#D9CEB8] bg-white rounded-xl px-3 py-3 text-base font-semibold text-gray-900 focus:outline-none focus:border-[#132238]"
            >
              {(Object.keys(UNIT_LABELS) as Unit[]).map((u) => (
                <option key={u} value={u}>
                  {UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* QUICK OBJECT PRESETS */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2">
            Quick Real-World Presets:
          </p>
          <div className="flex flex-wrap gap-2">
            {OBJECT_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => handlePresetObject(preset.value, preset.unit)}
                className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white border border-[#D9CEB8] text-[#132238] hover:border-[#C59B43] hover:bg-[#F4E8CC]/60 transition"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* LIVE RESULT CARD */}
        <div className="bg-[#132238] text-white rounded-xl p-6 border-2 border-[#C59B43]">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#C59B43] mb-3">
            {direction === "real-to-mini"
              ? `Scaled Miniature Size (1:${isValid ? activeScale : "?"})`
              : `Equivalent Real-World Size (from 1:${isValid ? activeScale : "?"})`}
          </p>

          {isValid ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {direction === "real-to-mini" ? (
                <>
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-2xl sm:text-3xl font-extrabold text-white">
                      {formatNumber(results.mm)}{" "}
                      <span className="text-base font-semibold text-[#F4E8CC]">
                        mm
                      </span>
                    </div>
                    <div className="text-xs text-slate-300 mt-1">
                      Millimeters (best for rulers &amp; calipers)
                    </div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-2xl sm:text-3xl font-extrabold text-white">
                      {formatNumber(results.cm)}{" "}
                      <span className="text-base font-semibold text-[#F4E8CC]">
                        cm
                      </span>
                    </div>
                    <div className="text-xs text-slate-300 mt-1">
                      Centimeters
                    </div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-2xl sm:text-3xl font-extrabold text-white">
                      {formatNumber(results.in)}{" "}
                      <span className="text-base font-semibold text-[#F4E8CC]">
                        in
                      </span>
                    </div>
                    <div className="text-xs text-slate-300 mt-1">Inches</div>
                  </div>
                </>
              ) : (
                <>
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-2xl sm:text-3xl font-extrabold text-white">
                      {formatNumber(results.ft)}{" "}
                      <span className="text-base font-semibold text-[#F4E8CC]">
                        ft
                      </span>
                    </div>
                    <div className="text-xs text-slate-300 mt-1">
                      Feet ({formatNumber(results.in)} in)
                    </div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-2xl sm:text-3xl font-extrabold text-white">
                      {formatNumber(results.m)}{" "}
                      <span className="text-base font-semibold text-[#F4E8CC]">
                        m
                      </span>
                    </div>
                    <div className="text-xs text-slate-300 mt-1">Meters</div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-2xl sm:text-3xl font-extrabold text-white">
                      {formatNumber(results.cm)}{" "}
                      <span className="text-base font-semibold text-[#F4E8CC]">
                        cm
                      </span>
                    </div>
                    <div className="text-xs text-slate-300 mt-1">
                      Centimeters
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <p className="text-sm text-slate-300">
              Enter a positive measurement and scale ratio above to see your
              converted dimensions.
            </p>
          )}
        </div>

        {/* MULTI-SCALE COMPARISON TABLE (REAL -> MINI) */}
        {isValid && direction === "real-to-mini" && (
          <div className="bg-white border border-[#D9CEB8] rounded-xl overflow-hidden">
            <div className="px-4 py-3 bg-[#F4E8CC]/60 border-b border-[#D9CEB8]">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#132238]">
                Compare {inputValue} {inputUnit} Across Popular Miniature Scales
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                  <tr>
                    <th className="px-4 py-2.5">Scale</th>
                    <th className="px-4 py-2.5">Millimeters</th>
                    <th className="px-4 py-2.5">Centimeters</th>
                    <th className="px-4 py-2.5">Inches</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[12, 16, 20, 24, 48].map((ratio) => {
                    const mm = inputInMm / ratio;
                    const isSelected = !isCustomScale && selectedScale === ratio;
                    return (
                      <tr
                        key={ratio}
                        className={isSelected ? "bg-amber-50/70 font-bold" : ""}
                      >
                        <td className="px-4 py-2.5 text-[#132238] font-bold">
                          1:{ratio}
                        </td>
                        <td className="px-4 py-2.5">{formatNumber(mm)} mm</td>
                        <td className="px-4 py-2.5">
                          {formatNumber(mm / 10)} cm
                        </td>
                        <td className="px-4 py-2.5">
                          {formatNumber(mm / 25.4)} in
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}