"use client";

import { useState } from "react";
import { Split, Stage } from "./parts";

const BTN = {
  Normal: ["bg-accent text-coal", "Tampilan sehari-hari. Harus sudah jelas bisa ditekan."],
  Disentuh: ["bg-ink text-canvas", "Berubah saat kursor lewat, supaya orang yakin ini bisa ditekan."],
  Ditekan: ["bg-ink text-canvas scale-95", "Mengecil sedikit, seperti tombol sungguhan."],
  Memproses: ["bg-accent text-coal", "Menahan tekanan kedua, dan bilang bahwa prosesnya berjalan."],
  Nonaktif: ["bg-track text-muted", "Pakai seperlunya, dan jelaskan di dekatnya kenapa belum bisa ditekan."],
} as const;
const INP = {
  Normal: ["border-muted", "", "Label selalu terlihat, contoh isian di dalam."],
  Fokus: ["border-ink outline outline-[3px] outline-offset-2 outline-accent", "", "Garis tebal menandai kolom yang sedang diisi."],
  Salah: ["border-bad", "Email perlu tanda @, contohnya nama@email.com", "Bilang apa yang salah dan cara memperbaikinya."],
  Benar: ["border-ok", "Email ini bisa dipakai", "Cukup kalau konfirmasinya memang membantu."],
} as const;

export default function ComponentSimulator() {
  const [b, setB] = useState<keyof typeof BTN>("Normal");
  const [f, setF] = useState<keyof typeof INP>("Normal");
  return (
    <Split
      controls={
        <>
          <h3 className="text-lg font-bold">Tombol</h3>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(BTN) as (keyof typeof BTN)[]).map((s) => <button key={s} className="chip" aria-pressed={b === s} onClick={() => setB(s)}>{s}</button>)}
          </div>
          <p className="min-h-[48px] text-[15px] leading-relaxed text-muted" aria-live="polite">{BTN[b][1]}</p>
          <h3 className="mt-3 text-lg font-bold">Kolom isian</h3>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(INP) as (keyof typeof INP)[]).map((s) => <button key={s} className="chip" aria-pressed={f === s} onClick={() => setF(s)}>{s}</button>)}
          </div>
          <p className="min-h-[48px] text-[15px] leading-relaxed text-muted" aria-live="polite">{INP[f][2]}</p>
        </>
      }
    >
      <Stage>
        <div className="card w-full max-w-sm p-7" aria-hidden="true">
          <b className="block">Email</b>
          <span className={`mt-2 flex h-12 items-center rounded-xl border-[1.5px] px-4 transition-colors duration-300 ${INP[f][0]} ${f === "Normal" ? "text-muted" : ""}`}>
            {f === "Normal" ? "nama@email.com" : f === "Salah" ? "sari.email.com" : "sari@email.com"}
          </span>
          <span className={`mt-1.5 block min-h-[44px] text-sm ${f === "Salah" ? "text-bad" : "text-ok"}`}>{INP[f][1]}</span>
          <span className={`flex h-[52px] items-center justify-center gap-3 rounded-xl font-semibold transition-[transform,background,color] duration-300 ease-out ${BTN[b][0]}`}>
            {b === "Memproses" && <i className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />}
            {b === "Memproses" ? "Mengirim" : "Kirim undangan"}
          </span>
        </div>
      </Stage>
    </Split>
  );
}
