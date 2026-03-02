"use client";

import { useRef, useState } from "react";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onVerify: () => void;
  shake: boolean;
}

export default function SerialInput({
  value,
  onChange,
  onVerify,
  shake,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="relative mb-5">
      <input
        ref={inputRef}
        type="text"
        maxLength={12}
        value={value}
        onChange={(e) => onChange(e.target.value.toUpperCase())}
        onKeyDown={(e) => e.key === "Enter" && onVerify()}
        placeholder="Ej: 120873395"
        spellCheck={false}
        autoComplete="off"
        className={`
          w-full bg-[#0d0f0e] border border-[#2a2e2a] rounded-xl
          px-5 pr-14 py-4
          font-dm-mono text-xl tracking-[3px] text-[#e8ede9] uppercase
          placeholder:text-[#7a8c7b] placeholder:text-sm placeholder:tracking-widest
          outline-none focus:border-[#c9a84c] transition-colors duration-200
          ${shake ? "animate-shake" : ""}
        `}
      />
      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#7a8c7b] text-xl pointer-events-none select-none">
        🔍
      </span>
    </div>
  );
}
