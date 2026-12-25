"use client";

import type { ReactNode } from "react";
import { hexToRgb } from "@/lib/color";

export function Split({ controls, children }: { controls: ReactNode; children: ReactNode }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(280px,380px)_1fr] lg:gap-12">
      <div className="order-2 grid content-start gap-5 lg:order-1">{controls}</div>
      <div className="order-1 min-w-0 lg:order-2">{children}</div>
    </div>
  );
}

export function Stage({ children, className = "", style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`dots grid min-h-[340px] place-items-center overflow-hidden rounded-2xl border bg-canvas p-5 sm:min-h-[420px] sm:p-10 ${className}`} style={style}>
      {children}
    </div>
  );
}

export function Slider({
  label, value, min, max, step = 1, unit = "", onChange,
}: {
  label: string; value: number; min: number; max: number; step?: number; unit?: string; onChange: (v: number) => void;
}) {
  return (
    <label className="block text-[15px]">
      <span className="flex justify-between">
        {label}
        <b className="font-semibold tabular-nums">{value}{unit}</b>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-1 w-full" />
    </label>
  );
}

export function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const ok = Boolean(hexToRgb(value));
  return (
    <div className="text-[15px]">
      <span>{label}</span>
      <span className={`mt-1.5 flex items-center gap-2 rounded-xl border-[1.5px] bg-surface p-1.5 ${ok ? "border-muted/60" : "border-bad"}`}>
        <input type="color" value={ok && value.length === 7 ? value : "#000000"} onChange={(e) => onChange(e.target.value)} className="h-10 w-10 shrink-0 cursor-pointer rounded-lg bg-transparent" aria-label={`Pilih ${label.toLowerCase()}`} />
        <input value={value} onChange={(e) => onChange(e.target.value)} className="h-10 w-full min-w-0 bg-transparent font-mono text-sm uppercase outline-none" aria-label={`Kode hex ${label.toLowerCase()}`} aria-invalid={!ok} />
      </span>
      {!ok && <span className="mt-1 block text-sm text-bad">Pakai format seperti #1A2B3C.</span>}
    </div>
  );
}
