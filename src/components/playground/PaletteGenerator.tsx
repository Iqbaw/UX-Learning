"use client";

import { useState } from "react";
import { usePersistentState } from "@/lib/usePersistentState";
import { complementary, generateScale, hexToRgb, readableText } from "@/lib/color";
import { CopyButton } from "./CopyButton";
import { ColorField, Split, Stage } from "./parts";

const PRESETS = ["#FF5C2E", "#1F6F54", "#1D4ED8", "#7C3AED", "#B45309", "#BE185D"];

function Row({ title, scale }: { title: string; scale: { name: number; hex: string }[] }) {
  const [copied, setCopied] = useState("");
  return (
    <div className="w-full">
      <p className="mb-2 flex justify-between text-[15px] font-semibold">{title}<span className="font-normal text-muted" role="status">{copied && `${copied} tersalin`}</span></p>
      <div className="grid grid-cols-5 overflow-hidden rounded-xl sm:grid-cols-10">
        {scale.map((s) => (
          <button
            key={s.name}
            onClick={() => navigator.clipboard?.writeText(s.hex).then(() => setCopied(s.hex), () => setCopied(""))}
            className="flex h-20 flex-col items-center justify-end pb-2 text-xs font-semibold transition-[padding] duration-300 ease-out hover:pb-5"
            style={{ background: s.hex, color: readableText(s.hex) }}
            aria-label={`Salin ${s.hex}`}
          >
            {s.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function PaletteGenerator() {
  const [base, setBase] = usePersistentState<string>("palette-base", "#FF5C2E");
  const valid = Boolean(hexToRgb(base));
  const safe = valid ? base : "#FF5C2E";
  const scale = generateScale(safe);
  const accent = complementary(safe);
  const at = (n: number) => scale.find((s) => s.name === n)?.hex ?? safe;
  return (
    <Split
      controls={
        <>
          <ColorField label="Warna dasar" value={base} onChange={setBase} />
          <div className="flex gap-2">
            {PRESETS.map((p) => <button key={p} onClick={() => setBase(p)} className="h-11 w-11 rounded-lg transition-transform duration-300 ease-out hover:-translate-y-1" style={{ background: p }} aria-label={`Pakai ${p}`} />)}
          </div>
          <p className="text-[15px] leading-relaxed text-muted">Tekan kotak warna untuk menyalin kodenya. Angka kecil untuk latar, angka besar untuk teks.</p>
          <CopyButton value={`:root {\n${scale.map((s) => `  --warna-${s.name}: ${s.hex};`).join("\n")}\n  --aksen: ${accent};\n}`} label="Salin variabel CSS" className="justify-self-start" />
        </>
      }
    >
      <Stage className="!block space-y-7">
        <Row title="Warna utama" scale={scale} />
        <Row title="Saran aksen" scale={generateScale(accent)} />
        <div className="rounded-xl p-6" style={{ background: at(50), color: at(900) }}>
          <b className="text-xl">Kelas memasak akhir pekan</b>
          <p className="mb-4 mt-1 text-[15px]" style={{ color: at(700) }}>Sabtu pukul 09.00, sisa 4 kursi.</p>
          <span className="inline-block rounded-lg px-5 py-3 text-[15px] font-semibold" style={{ background: at(600), color: readableText(at(600)) }}>Pesan kursi</span>
        </div>
      </Stage>
    </Split>
  );
}
