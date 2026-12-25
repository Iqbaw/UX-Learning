"use client";

import { useState } from "react";

const lin = (c: number) => (c / 255 <= 0.04045 ? c / 255 / 12.92 : ((c / 255 + 0.055) / 1.055) ** 2.4);

/** Teks putih di atas abu-abu yang digeser pengunjung, rasionya dihitung langsung. */
export function ContrastBand() {
  const [g, setG] = useState(196);
  const ratio = 1.05 / (lin(g) + 0.05);
  const pass = ratio >= 4.5;
  return (
    <section className="overflow-hidden text-white" style={{ background: `rgb(${g},${g},${g})` }}>
      <div className="wrap py-20 sm:py-28">
        <h2 className="max-w-[17ch] text-[2.5rem] font-bold leading-[1.06] sm:text-7xl">
          {pass ? "Nah, sekarang semua orang bisa membacanya." : "Kalimat ini susah dibaca, kan?"}
        </h2>
        <div className="mt-12 flex flex-col gap-6 rounded-2xl bg-coal p-5 sm:flex-row sm:items-center sm:gap-10 sm:p-7">
          <label className="flex-1 text-[15px] font-medium">
            Geser untuk menggelapkan latarnya
            <input
              type="range"
              min={24}
              max={214}
              value={238 - g}
              onChange={(e) => setG(238 - Number(e.target.value))}
              className="mt-2 block w-full"
              aria-valuetext={`Kontras ${ratio.toFixed(1)} banding 1`}
            />
          </label>
          <p className="flex items-center gap-5 sm:w-[340px]" aria-live="off">
            <span className="w-[2.6em] shrink-0 text-5xl font-bold tabular-nums tracking-tight">{ratio.toFixed(1).replace(".", ",")}</span>
            <span className={`text-[15px] leading-snug ${pass ? "text-[#74DDA8]" : "text-[#FF9D9D]"}`}>
              {pass ? "Lolos. Minimal untuk teks biasa 4,5." : ratio >= 3 ? "Hanya cukup untuk teks besar." : "Belum lolos. Butuh minimal 4,5."}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
