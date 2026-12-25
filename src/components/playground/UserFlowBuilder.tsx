"use client";

import { useState } from "react";
import { Split, Stage } from "./parts";
import { InfoCallout } from "@/components/ui";
import { IconClose } from "@/components/icons";

const KIND = {
  Mulai: { c: "#15161A", t: "#fff", hint: "Buka aplikasi" },
  Aksi: { c: "#fff", t: "#15161A", hint: "Pilih barang" },
  Keputusan: { c: "#FFD04A", t: "#15161A", hint: "Stok ada?" },
  Berhasil: { c: "#74DDA8", t: "#15161A", hint: "Pesanan masuk" },
  Gagal: { c: "#FF9D92", t: "#15161A", hint: "Tawarkan pilihan lain" },
} as const;
type Kind = keyof typeof KIND;
const START: { id: number; type: Kind }[] = [{ id: 1, type: "Mulai" }, { id: 2, type: "Aksi" }, { id: 3, type: "Keputusan" }];

export default function UserFlowBuilder() {
  const [nodes, setNodes] = useState(START);
  const has = (t: Kind) => nodes.some((n) => n.type === t);
  const [tone, title, msg] = !has("Mulai")
    ? (["amber", "Belum ada titik mulai", "Dari mana orang datang?"] as const)
    : !has("Berhasil")
      ? (["amber", "Belum ada akhir yang berhasil", "Apa tanda bahwa tujuannya tercapai?"] as const)
      : !has("Gagal")
        ? (["amber", "Baru jalan mulusnya", "Apa yang terjadi kalau gagal? Tambahkan satu."] as const)
        : (["green", "Alurnya lengkap", "Ada awal, akhir, dan jalan keluar saat gagal."] as const);
  return (
    <Split
      controls={
        <>
          <p className="text-[15px]">Tambah langkah</p>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(KIND) as Kind[]).map((t) => (
              <button key={t} className="chip" onClick={() => setNodes((n) => [...n, { id: Math.max(0, ...n.map((x) => x.id)) + 1, type: t }])}>+ {t}</button>
            ))}
          </div>
          <InfoCallout tone={tone} title={title}>{msg}</InfoCallout>
          <button onClick={() => setNodes(START)} className="justify-self-start text-[15px] font-semibold text-muted underline underline-offset-4 hover:text-ink">Mulai ulang</button>
        </>
      }
    >
      <Stage>
        <ol className="flex flex-wrap items-center justify-center gap-y-5">
          {nodes.map((n, i) => (
            <li key={n.id} className="flex items-center">
              <span
                className={`pop relative grid min-h-[76px] w-[136px] content-center border-2 border-coal px-3 text-center ${n.type === "Mulai" ? "rounded-full" : "rounded-xl"}`}
                style={{ background: KIND[n.type].c, color: KIND[n.type].t }}
              >
                <b className="text-[15px]">{n.type}</b>
                <span className="text-xs">{KIND[n.type].hint}</span>
                <button onClick={() => setNodes((x) => x.filter((y) => y.id !== n.id))} className="absolute -right-3 -top-3 grid h-8 w-8 place-items-center rounded-full border-2 border-coal bg-white text-coal" aria-label={`Hapus langkah ${i + 1}, ${n.type}`}>
                  <IconClose width={13} height={13} />
                </button>
              </span>
              {i < nodes.length - 1 && <span className="w-9 text-center text-2xl" aria-hidden="true">→</span>}
            </li>
          ))}
          {nodes.length === 0 && <li>Masih kosong. Mulai dengan menambah “Mulai”.</li>}
        </ol>
      </Stage>
    </Split>
  );
}
