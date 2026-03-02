"use client";

import { VerifyResult } from "@/lib/types";

interface Props {
  result: VerifyResult;
}

const configs = {
  valid: {
    wrapper: "bg-[#3ddc84]/8 border border-[#3ddc84]/30",
    titleColor: "text-[#3ddc84]",
    icon: "✅",
    title: "SERIE VÁLIDA",
    detail: (serial: string, denom: string) =>
      `El billete de ${denom} Bs. con serie "${serial}" no presenta irregularidades.`,
  },
  invalid: {
    wrapper: "bg-[#ff4d4d]/8 border border-[#ff4d4d]/30",
    titleColor: "text-[#ff4d4d]",
    icon: "🚫",
    title: "SERIE INVÁLIDA",
    detail: (serial: string, denom: string) =>
      `El billete de ${denom} Bs. con serie "${serial}" está en la lista negra.`,
  },
  idle: null,
};

export default function VerifyResultBox({ result }: Props) {
  if (result.status === "idle") return null;

  const cfg = configs[result.status];
  if (!cfg) return null;

  return (
    <div
      className={`mt-6 rounded-xl p-5 flex items-center gap-4 animate-pop-in ${cfg.wrapper}`}
      style={{ background: result.status === "valid" ? "rgba(61,220,132,0.08)" : "rgba(255,77,77,0.08)" }}
    >
      <span className="text-4xl flex-shrink-0">{cfg.icon}</span>
      <div>
        <p className={`font-bebas text-2xl tracking-widest ${cfg.titleColor}`}>
          {cfg.title}
        </p>
        <p className="text-xs text-[#7a8c7b] font-dm-mono mt-0.5">
          {cfg.detail(result.serial ?? "", result.denom ?? "")}
        </p>
      </div>
    </div>
  );
}
