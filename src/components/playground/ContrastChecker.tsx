"use client";

import { useState } from "react";
import { contrastRatio, hexToRgb } from "@/lib/color";
import { ColorField, Split, Stage } from "./parts";
import { IconCheck, IconClose } from "@/components/icons";

export default function ContrastChecker() {
  const [fg, setFg] = useState("#8A8F9B");
  const [bg, setBg] = useState("#FFFFFF");
  const r = contrastRatio(fg, bg) ?? 0;
  const tests: [string, number][] = [["Teks biasa (AA)", 4.5], ["Teks besar dan batas elemen", 3], ["Teks biasa (AAA)", 7]];
  return (
    <Split
      controls={
        <>
          <ColorField label="Warna teks" value={fg} onChange={setFg} />
          <ColorField label="Warna latar" value={bg} onChange={setBg} />
          <button onClick={() => { setFg(bg); setBg(fg); }} className="chip justify-self-start">Tukar warna</button>
          <p className="text-6xl font-bold tabular-nums tracking-tight" aria-live="polite">
            {r ? (Math.floor(r * 100) / 100).toFixed(2).replace(".", ",") : "?"}<span className="text-2xl text-muted"> banding 1</span>
          </p>
          <ul>
            {tests.map(([label, min]) => {
              const ok = r >= min;
              return (
                <li key={label} className="flex items-center gap-3 border-t py-3 text-[15px]">
                  <span className={ok ? "text-ok" : "text-bad"}>{ok ? <IconCheck width={20} height={20} /> : <IconClose width={20} height={20} />}</span>
                  <span className="flex-1">{label}, minimal {String(min).replace(".", ",")}</span>
                  <b className={ok ? "text-ok" : "text-bad"}>{ok ? "Lolos" : "Belum"}</b>
                </li>
              );
            })}
          </ul>
        </>
      }
    >
      <Stage style={{ background: hexToRgb(bg) ? bg : "#fff", color: hexToRgb(fg) ? fg : "#000" }}>
        <div className="max-w-md">
          <p className="text-4xl font-bold leading-tight">Bisa dibaca di bawah matahari?</p>
          <p className="mt-4 leading-relaxed">Bayangkan kamu berdiri di halte jam dua belas siang, layar redup, dan busnya hampir berangkat.</p>
          <p className="mt-4 text-[13px]">Keterangan kecil 13px</p>
        </div>
      </Stage>
    </Split>
  );
}
