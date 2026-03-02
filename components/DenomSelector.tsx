"use client";

import { Denomination } from "@/lib/types";

interface Props {
  selected: Denomination;
  onChange: (d: Denomination) => void;
}

const denoms: { value: Denomination; color: string; activeClasses: string }[] =
  [
    {
      value: "10",
      color: "#8494FF",
      activeClasses: "border-[#8494FF] bg-[#8494FF]/10 text-[#8494FF]",
    },
    {
      value: "20",
      color: "#e8a020",
      activeClasses: "border-[#e8a020] bg-[#e8a020]/10 text-[#e8a020]",
    },
    {
      value: "50",
      color: "#C47BE4",
      activeClasses: "border-[#C47BE4] bg-[#C47BE4]/10 text-[#C47BE4]",
    },
  ];

export default function DenomSelector({ selected, onChange }: Props) {
  return (
    <div className="grid grid-cols-3 gap-3 mb-7">
      {denoms.map((d) => {
        const isActive = selected === d.value;
        return (
          <button
            key={d.value}
            onClick={() => onChange(d.value)}
            className={`
              flex flex-col items-center gap-1.5 px-2 py-4 rounded-xl border transition-all duration-200
              ${
                isActive
                  ? d.activeClasses
                  : "border-[#2a2e2a] text-[#7a8c7b] hover:border-[#c9a84c] hover:text-[#e8ede9]"
              }
            `}
          >
            <span className="font-bebas text-[32px] leading-none tracking-wide">
              {d.value}
            </span>
            <span className="text-[11px] tracking-widest uppercase font-dm-mono">
              Bolivianos
            </span>
            <span
              className="mt-0.5 h-[3px] w-6 rounded-full"
              style={{ backgroundColor: isActive ? d.color : "currentColor" }}
            />
          </button>
        );
      })}
    </div>
  );
}
