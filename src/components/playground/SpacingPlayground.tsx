"use client";

import { usePersistentState } from "@/lib/usePersistentState";
import { CopyButton } from "./CopyButton";
import { Slider, Split, Stage } from "./parts";
import { InfoCallout } from "@/components/ui";

export default function SpacingPlayground() {
  const [padding, setPadding] = usePersistentState<number>("space-padding", 24);
  const [gap, setGap] = usePersistentState<number>("space-gap", 16);
  const [grid, setGrid] = usePersistentState<boolean>("space-grid", true);
  const fits = (n: number) => padding % n === 0 && gap % n === 0;

  const [tone, title, msg] = fits(8)
    ? (["green", "Pas di grid 8", "Semua jarak kelipatan 8. Iramanya terasa rapi."] as const)
    : fits(4)
      ? (["blue", "Masih di grid 4", "Boleh untuk detail kecil. Untuk jarak utama, pakai kelipatan 8."] as const)
      : (["amber", "Di luar sistem", "Mata akan merasa ada yang janggal. Bulatkan ke kelipatan 8 terdekat."] as const);

  return (
    <Split
      controls={
        <>
          <Slider label="Ruang dalam kartu" value={padding} min={4} max={48} unit="px" onChange={setPadding} />
          <Slider label="Jarak antar isi" value={gap} min={2} max={40} unit="px" onChange={setGap} />
          <button onClick={() => setGrid((g) => !g)} aria-pressed={grid} className="chip justify-self-start">Garis bantu 8px</button>
          <InfoCallout tone={tone} title={title}>{msg}</InfoCallout>
          <CopyButton value={`padding: ${padding}px;\ngap: ${gap}px;`} className="justify-self-start" />
        </>
      }
    >
      <Stage>
        <div
          className="flex w-full max-w-[320px] flex-col rounded-xl bg-white text-coal"
          style={{
            padding, gap,
            backgroundImage: grid ? "linear-gradient(90deg,rgba(255,92,46,.28) 1px,transparent 1px),linear-gradient(rgba(255,92,46,.28) 1px,transparent 1px)" : undefined,
            backgroundSize: "8px 8px",
          }}
        >
          <span className="block h-32 rounded-lg" style={{ background: "#86C5FF" }} />
          <b className="text-lg leading-6">Payung lipat biru</b>
          <span className="leading-6">Muat di tas kecil, tahan angin.</span>
          <span className="rounded-lg bg-[#FF5C2E] py-3 text-center font-semibold">Beli Rp85.000</span>
        </div>
      </Stage>
    </Split>
  );
}
