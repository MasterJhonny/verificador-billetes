"use client";

import { HistoryEntry } from "@/lib/types";

interface Props {
  history: HistoryEntry[];
}

export default function HistoryPanel({ history }: Props) {
  if (history.length === 0) return null;

  return (
    <div className="w-full max-w-[620px] mt-6 animate-fade-up">
      <div className="flex items-center gap-3 mb-4 text-[#7a8c7b] font-dm-mono text-[11px] tracking-widest uppercase">
        <div className="flex-1 h-px bg-[#2a2e2a]" />
        <span>Historial de Consultas</span>
        <div className="flex-1 h-px bg-[#2a2e2a]" />
      </div>

      <div className="flex flex-col gap-2">
        {history.map((entry) => (
          <div
            key={entry.id}
            className="bg-[#141714] border border-[#2a2e2a] rounded-xl px-4 py-3 flex items-center gap-3 font-dm-mono text-sm animate-fade-up"
          >
            <div
              className={`w-2 h-2 rounded-full shrink-0 ${
                entry.valid ? "bg-[#3ddc84]" : "bg-[#ff4d4d]"
              }`}
            />
            <span className="flex-1 tracking-widest text-[#e8ede9]">
              {entry.serial}
            </span>
            <span className="text-[#7a8c7b] text-[11px]">{entry.denom} Bs</span>
            <span
              className={`text-[11px] tracking-wider uppercase ${
                entry.valid ? "text-[#3ddc84]" : "text-[#ff4d4d]"
              }`}
            >
              {entry.valid ? "VÁLIDA" : "INVÁLIDA"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
