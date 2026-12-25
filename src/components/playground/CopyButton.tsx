"use client";

import { useState } from "react";
import { IconCheck } from "@/components/icons";

export function CopyButton({ value, label = "Salin CSS", className = "" }: { value: string; label?: string; className?: string }) {
  const [state, setState] = useState<"idle" | "ok" | "fail">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setState("ok");
    } catch {
      setState("fail");
    }
    setTimeout(() => setState("idle"), 1800);
  };
  return (
    <button onClick={copy} className={`btn btn-ghost btn-sm ${className}`} aria-live="polite">
      {state === "ok" ? <span className="pop flex items-center gap-1.5"><IconCheck width={16} height={16} /> Tersalin</span> : state === "fail" ? "Gagal menyalin" : label}
    </button>
  );
}
