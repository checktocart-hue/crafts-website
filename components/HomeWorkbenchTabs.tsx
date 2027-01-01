"use client";

import { useState } from "react";
import Link from "next/link";
import { Ruler, Droplets, LifeBuoy, ArrowRight } from "lucide-react";
import ScaleCalculator from "@/components/ScaleCalculator";
import AdhesiveSelector from "@/components/AdhesiveSelector";
import TroubleshootingAssistant from "@/components/TroubleshootingAssistant";

type TabId = "scale" | "adhesive" | "troubleshoot";

const TABS: {
  id: TabId;
  label: string;
  href: string;
  icon: React.ReactNode;
}[] = [
  {
    id: "scale",
    label: "Scale Calculator",
    href: "/tools/scale-calculator",
    icon: <Ruler size={16} />,
  },
  {
    id: "adhesive",
    label: "Adhesive Selector",
    href: "/tools/adhesive-selector",
    icon: <Droplets size={16} />,
  },
  {
    id: "troubleshoot",
    label: "Troubleshooting Assistant",
    href: "/tools/troubleshooting-assistant",
    icon: <LifeBuoy size={16} />,
  },
];

export default function HomeWorkbenchTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("scale");
  const current = TABS.find((t) => t.id === activeTab) || TABS[0];

  return (
    <div>
      {/* Tab Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="inline-flex flex-wrap gap-2 bg-[#F3EBDC] p-1.5 rounded-xl border border-[#D9CEB8]">
          {TABS.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold transition ${
                  isActive
                    ? "bg-[#132238] text-white shadow-sm"
                    : "text-[#132238] hover:bg-white/70"
                }`}
              >
                <span className={isActive ? "text-[#F2C12E]" : "text-[#8C6A1E]"}>
                  {tab.icon}
                </span>
                {tab.label}
              </button>
            );
          })}
        </div>

        <Link
          href={current.href}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#132238] hover:text-[#8C6A1E] transition"
        >
          Open full {current.label} page <ArrowRight size={15} />
        </Link>
      </div>

      {/* Active Tool */}
      <div>
        {activeTab === "scale" && <ScaleCalculator />}
        {activeTab === "adhesive" && <AdhesiveSelector />}
        {activeTab === "troubleshoot" && <TroubleshootingAssistant />}
      </div>
    </div>
  );
}