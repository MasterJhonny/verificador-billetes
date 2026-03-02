"use client";

import { useState } from "react";
import { BlacklistEntry, DenomFilter } from "@/lib/types";
import { generateId, normalizeSerial, DENOM_LABELS } from "@/lib/utils";

interface Props {
  blacklist: BlacklistEntry[];
  onChange: (list: BlacklistEntry[]) => void;
}

const denomOptions: DenomFilter[] = ["10", "20", "50", "ALL"];

const badgeStyles: Record<DenomFilter, string> = {
  "10": "bg-[#8494FF]/15 text-[#8494FF]",
  "20": "bg-[#e8a020]/15 text-[#e8a020]",
  "50": "bg-[#C47BE4]/15 text-[#C47BE4]",
  ALL: "bg-[#c9a84c]/15 text-[#c9a84c]",
};

export default function BlacklistManager({ blacklist, onChange }: Props) {
  const [serial, setSerial] = useState("");
  const [denom, setDenom] = useState<DenomFilter>("10");
  const [error, setError] = useState("");

  const handleRemove = (id: string) => {
    onChange(blacklist.filter((i) => i.id !== id));
  };

  return (
    <div className="w-full max-w-[620px] mt-6 animate-fade-up">
      <div className="bg-[#141714] border border-[#2a2e2a] rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#2a2e2a]">
          <h2 className="font-bebas text-[22px] tracking-widest text-[#e8ede9]">
            ⛔ Lista de Series Inválidas
          </h2>
          <span className="font-dm-mono text-xs text-[#7a8c7b]">
            {blacklist.length} registro{blacklist.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Add Row */}
        <div className="flex justify-between px-8 py-4 border-b border-[#2a2e2a]">
          <div className="font-bebas text-[16px]">cortes</div>
          <p className="font-dm-mono text-[16px]">series: desde - hasta</p>
        </div>

        {error && (
          <p className="px-6 py-2 text-xs text-[#ff4d4d] font-dm-mono">
            {error}
          </p>
        )}

        {/* List */}
        <div className="max-h-96 overflow-y-auto scrollbar-thin">
          {blacklist.length === 0 ? (
            <p className="text-center py-10 text-[#7a8c7b] text-sm font-dm-mono">
              Sin series registradas
            </p>
          ) : (
            blacklist.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center px-8 py-3.5 border-b border-[#2a2e2a]/50 last:border-b-0 hover:bg-white/[0.02] transition-colors"
              >
                <span
                  className={`font-bebas text-sm tracking-wide px-2 py-0.5 rounded shrink-0 ${badgeStyles[item.denom]}`}
                >
                  {DENOM_LABELS[item.denom]}
                </span>
                <span className="font-dm-mono text-sm tracking-widest text-[#e8ede9]">
                  {item.desde} - {item.hasta}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
