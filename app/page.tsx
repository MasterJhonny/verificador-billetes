"use client";

import { useState, useCallback } from "react";
import { Denomination } from "@/lib/types";
import type { BlacklistEntry, HistoryEntry, VerifyResult } from "@/lib/types";
import {
  DEFAULT_BLACKLIST,
  normalizeSerial,
  checkBlacklist,
  generateId,
} from "@/lib/utils";
import DenomSelector from "@/components/DenomSelector";
import SerialInput from "@/components/SerialInput";
import VerifyResultBox from "@/components/VerifyResultBox";
import BlacklistManager from "@/components/BlacklistManager";
import HistoryPanel from "@/components/HistoryPanel";

export default function Home() {
  const [selectedDenom, setSelectedDenom] = useState<Denomination>("10");
  const [serialValue, setSerialValue] = useState("");
  const [shake, setShake] = useState(false);
  const [result, setResult] = useState<VerifyResult>({ status: "idle" });
  const [blacklist, setBlacklist] =
    useState<BlacklistEntry[]>(DEFAULT_BLACKLIST);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const handleDenomChange = (d: Denomination) => {
    setSelectedDenom(d);
    setResult({ status: "idle" });
  };

  const handleVerify = useCallback(() => {
    const serial = parseInt(normalizeSerial(serialValue));

    if (!serial) {
      setShake(true);
      setTimeout(() => setShake(false), 400);
      return;
    }

    if (serial.toString().length > 9) {
      setShake(true);
      setTimeout(() => setShake(false), 400);
      return;
    }

    const match = checkBlacklist(serial, selectedDenom, blacklist);
    console.log("🚀 ~ Home ~ match:", match);
    const status = match ? "invalid" : "valid";

    setResult({
      status,
      serial: serial.toString(),
      denom: selectedDenom,
      matchedEntry: match,
    });

    const entry: HistoryEntry = {
      id: generateId(),
      serial: serial.toString(),
      denom: selectedDenom,
      valid: !match,
      checkedAt: new Date(),
    };

    setHistory((prev) => [entry, ...prev].slice(0, 8));
  }, [serialValue, selectedDenom, blacklist]);

  return (
    <main className="min-h-screen flex flex-col items-center px-5 py-10 pb-20 relative">
      {/* Ambient gradients */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 20% 10%, rgba(201,168,76,0.08) 0%, transparent 60%), radial-gradient(ellipse 50% 50% at 80% 80%, rgba(61,220,132,0.05) 0%, transparent 60%)",
        }}
      />

      {/* Header */}
      <header className="text-center mb-12 animate-fade-down">
        <div className="flex items-center justify-center gap-4 mb-2">
          <div className="w-10 h-10 border-2 border-[#c9a84c] rounded-full flex items-center justify-center text-lg">
            🇧🇴
          </div>
        </div>
        <h1 className="font-mono text-[clamp(40px,8vw,72px)] tracking-[4px] text-[#c9a84c] leading-none font-stretch-extra-condensed">
          VERIFICADOR
        </h1>
        <p className="font-dm-mono text-[14px] text-[#7a8c7b] tracking-[3px] uppercase mt-1">
          Solo Billetes de la Serie B
        </p>
      </header>

      {/* Main Card */}
      <div className="w-full max-w-[620px] bg-[#141714] border border-[#2a2e2a] rounded-2xl p-9 relative animate-fade-up top-gold-line">
        <p className="font-dm-mono text-[11px] tracking-[2px] uppercase text-[#7a8c7b] mb-3">
          01 — Seleccionar Corte
        </p>
        <DenomSelector selected={selectedDenom} onChange={handleDenomChange} />

        <p className="font-dm-mono text-[11px] tracking-[2px] uppercase text-[#7a8c7b] mb-3">
          02 — Número de Serie
        </p>
        <SerialInput
          value={serialValue}
          onChange={setSerialValue}
          onVerify={handleVerify}
          shake={shake}
        />

        <button
          onClick={handleVerify}
          className="w-full bg-[#c9a84c] hover:bg-[#d4b05a] text-[#0d0f0e] border-none rounded-xl py-4 font-mono font-weight-bold text-[22px] tracking-[3px] cursor-pointer transition-all duration-200 hover:-translate-y-px active:translate-y-0"
        >
          VERIFICAR BILLETE
        </button>

        <VerifyResultBox result={result} />
      </div>

      {/* Blacklist Manager */}
      <BlacklistManager blacklist={blacklist} onChange={setBlacklist} />

      {/* History */}
      <HistoryPanel history={history} />

      {/* Footer */}
      <footer className="mt-16 font-dm-mono text-[11px] text-[#7a8c7b] tracking-[2px] text-center">
        VERIFICADOR · SOLO USO REFERENCIAL · V1.0
      </footer>
    </main>
  );
}
