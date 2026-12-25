"use client";

import { useEffect, useRef, useState } from "react";
import { Split, Stage } from "./parts";
import { IconClose } from "@/components/icons";

const L = ({ w, h = 9, className = "bg-track" }: { w: string; h?: number; className?: string }) => <i className={`block rounded ${className}`} style={{ width: w, height: h }} />;
const BLOCKS = {
  "Judul besar": <div className="grid gap-2"><L w="85%" h={18} className="bg-ink" /><L w="60%" h={18} className="bg-ink" /></div>,
  Paragraf: <div className="grid gap-2"><L w="100%" /><L w="94%" /><L w="70%" /></div>,
  Gambar: <div className="relative h-24 overflow-hidden rounded border-2 border-muted"><svg className="h-full w-full text-muted" preserveAspectRatio="none" viewBox="0 0 10 10"><path d="M0 0l10 10M10 0 0 10" stroke="currentColor" strokeWidth=".1" /></svg></div>,
  Tombol: <L w="130px" h={36} className="bg-accent" />,
  "Tiga kartu": <div className="grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <span key={i} className="grid h-20 content-end gap-1.5 rounded border-2 border-muted p-2"><L w="80%" h={7} /><L w="50%" h={7} /></span>)}</div>,
  Pertanyaan: <div className="grid gap-2">{[0, 1].map((i) => <span key={i} className="flex justify-between border-b pb-2"><L w="60%" /><b className="leading-none">+</b></span>)}</div>,
} as const;
type Kind = keyof typeof BLOCKS;

export default function WireframeBuilder() {
  const [blocks, setBlocks] = useState<{ id: number; type: Kind }[]>([
    { id: 1, type: "Judul besar" }, { id: 2, type: "Tombol" }, { id: 3, type: "Gambar" }, { id: 4, type: "Tiga kartu" },
  ]);
  const [held, setHeld] = useState<number | null>(null);
  const list = useRef<HTMLOListElement>(null);

  const move = (id: number, to: number) =>
    setBlocks((b) => {
      const from = b.findIndex((x) => x.id === id);
      if (to < 0 || to >= b.length || from === to) return b;
      const n = [...b];
      n.splice(to, 0, ...n.splice(from, 1));
      return n;
    });

  // Seret lewat window, karena baris yang berpindah tempat di DOM kehilangan pointer capture.
  const drag = useRef<(y: number) => void>(() => {});
  drag.current = (y) => {
    const from = blocks.findIndex((x) => x.id === held);
    const items = list.current?.children;
    if (held === null || from < 0 || !items) return;
    const mid = (i: number) => { const r = items[i].getBoundingClientRect(); return r.top + r.height / 2; };
    let to = from;
    while (to > 0 && y < mid(to - 1)) to--;
    while (to < blocks.length - 1 && y > mid(to + 1)) to++;
    if (to !== from) move(held, to);
  };
  useEffect(() => {
    if (held === null) return;
    const onMove = (e: PointerEvent) => drag.current(e.clientY);
    const stop = () => setHeld(null);
    addEventListener("pointermove", onMove);
    addEventListener("pointerup", stop);
    addEventListener("pointercancel", stop);
    return () => {
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerup", stop);
      removeEventListener("pointercancel", stop);
    };
  }, [held]);

  return (
    <Split
      controls={
        <>
          <p className="text-[15px]">Tambah blok</p>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(BLOCKS) as Kind[]).map((t) => (
              <button key={t} className="chip" onClick={() => setBlocks((b) => [...b, { id: Math.max(0, ...b.map((x) => x.id)) + 1, type: t }])}>+ {t}</button>
            ))}
          </div>
          <p className="text-[15px] leading-relaxed text-muted">
            Seret pegangan di kiri untuk mengubah urutan, atau fokus ke pegangannya lalu tekan panah atas dan bawah. Baca hasilnya dari atas: ceritanya masuk akal?
          </p>
        </>
      }
    >
      <Stage>
        <ol ref={list} className="card grid w-full max-w-md gap-2 p-3">
          {blocks.map((b, i) => (
            <li key={b.id} className={`flex items-center gap-3 rounded-xl border bg-surface py-3.5 pr-2 transition-[transform,box-shadow] duration-200 ${held === b.id ? "z-10 scale-[1.02] shadow-xl" : ""}`}>
              <button
                className="grid h-11 w-10 shrink-0 cursor-grab touch-none place-items-center text-xl leading-none text-muted active:cursor-grabbing"
                aria-label={`Pindahkan ${b.type}, posisi ${i + 1} dari ${blocks.length}`}
                onPointerDown={() => setHeld(b.id)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                    e.preventDefault();
                    move(b.id, i + (e.key === "ArrowUp" ? -1 : 1));
                  }
                }}
              >
                ⠿
              </button>
              <span className="min-w-0 flex-1">{BLOCKS[b.type]}</span>
              <button onClick={() => setBlocks((x) => x.filter((y) => y.id !== b.id))} className="grid h-11 w-10 shrink-0 place-items-center text-muted hover:text-bad" aria-label={`Hapus ${b.type}`}>
                <IconClose width={16} height={16} />
              </button>
            </li>
          ))}
          {blocks.length === 0 && <li className="p-8 text-center text-muted">Kosong. Tambahkan blok pertama, biasanya judul.</li>}
        </ol>
      </Stage>
    </Split>
  );
}
