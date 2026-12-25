"use client";

import { usePersistentState } from "@/lib/usePersistentState";
import { CopyButton } from "./CopyButton";
import { Slider, Split, Stage } from "./parts";

interface ShadowState { x: number; y: number; blur: number; spread: number; opacity: number; radius: number }
const PRESETS: [string, ShadowState][] = [
  ["Halus", { x: 0, y: 4, blur: 12, spread: -2, opacity: 12, radius: 16 }],
  ["Kartu", { x: 0, y: 12, blur: 32, spread: -6, opacity: 20, radius: 20 }],
  ["Melayang", { x: 0, y: 24, blur: 48, spread: -8, opacity: 28, radius: 24 }],
  ["Tegas", { x: 6, y: 6, blur: 0, spread: 0, opacity: 60, radius: 4 }],
];

export default function ShadowPlayground() {
  const [s, setS] = usePersistentState<ShadowState>("shadow", PRESETS[1][1]);
  const set = (k: keyof ShadowState) => (v: number) => setS((p) => ({ ...p, [k]: v }));
  const shadow = `${s.x}px ${s.y}px ${s.blur}px ${s.spread}px rgba(21, 22, 26, ${(s.opacity / 100).toFixed(2)})`;
  return (
    <Split
      controls={
        <>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map(([name, p]) => <button key={name} onClick={() => setS(p)} className="chip">{name}</button>)}
          </div>
          <Slider label="Geser samping" value={s.x} min={-40} max={40} unit="px" onChange={set("x")} />
          <Slider label="Geser bawah" value={s.y} min={-40} max={60} unit="px" onChange={set("y")} />
          <Slider label="Blur" value={s.blur} min={0} max={80} unit="px" onChange={set("blur")} />
          <Slider label="Sebaran" value={s.spread} min={-30} max={30} unit="px" onChange={set("spread")} />
          <Slider label="Kepekatan" value={s.opacity} min={0} max={60} unit="%" onChange={set("opacity")} />
          <Slider label="Sudut" value={s.radius} min={0} max={40} unit="px" onChange={set("radius")} />
          <CopyButton value={`box-shadow: ${shadow};\nborder-radius: ${s.radius}px;`} className="justify-self-start" />
        </>
      }
    >
      <Stage className="!bg-[#ECEEF1]">
        <div className="grid h-52 w-52 place-items-center bg-white p-6 text-center text-[15px] leading-snug text-coal" style={{ boxShadow: shadow, borderRadius: s.radius }}>
          Makin jauh dari latar, makin besar blurnya.
        </div>
      </Stage>
    </Split>
  );
}
