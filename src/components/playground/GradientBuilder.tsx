"use client";

import { usePersistentState } from "@/lib/usePersistentState";
import { hexToRgb } from "@/lib/color";
import { CopyButton } from "./CopyButton";
import { ColorField, Slider, Split, Stage } from "./parts";

interface Grad { c1: string; c2: string; angle: number }
const PRESETS: Grad[] = [
  { c1: "#FFD04A", c2: "#FF5C2E", angle: 160 },
  { c1: "#74DDA8", c2: "#1F6F54", angle: 180 },
  { c1: "#FF9FC4", c2: "#FFD04A", angle: 120 },
  { c1: "#86C5FF", c2: "#1D4ED8", angle: 200 },
];

export default function GradientBuilder() {
  const [g, setG] = usePersistentState<Grad>("gradient", PRESETS[0]);
  const ok = hexToRgb(g.c1) && hexToRgb(g.c2);
  const bg = `linear-gradient(${g.angle}deg, ${g.c1}, ${g.c2})`;
  return (
    <Split
      controls={
        <>
          <div className="flex gap-2">
            {PRESETS.map((p, i) => <button key={i} onClick={() => setG(p)} className="h-11 w-11 rounded-lg transition-transform duration-300 ease-out hover:-translate-y-1" style={{ background: `linear-gradient(${p.angle}deg, ${p.c1}, ${p.c2})` }} aria-label={`Contoh gradasi ${i + 1}`} />)}
          </div>
          <ColorField label="Warna awal" value={g.c1} onChange={(c1) => setG((p) => ({ ...p, c1 }))} />
          <ColorField label="Warna akhir" value={g.c2} onChange={(c2) => setG((p) => ({ ...p, c2 }))} />
          <Slider label="Sudut" value={g.angle} min={0} max={360} unit="°" onChange={(angle) => setG((p) => ({ ...p, angle }))} />
          <p className="text-[15px] leading-relaxed text-muted">Gradasi yang enak dilihat biasanya memakai dua warna bertetangga, bukan yang berseberangan.</p>
          <CopyButton value={`background: ${bg};`} className="justify-self-start" />
        </>
      }
    >
      <Stage style={{ background: ok ? bg : "#888" }}><span /></Stage>
    </Split>
  );
}
