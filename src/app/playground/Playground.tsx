"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const loading = () => <div className="min-h-[420px] animate-pulse rounded-2xl bg-track" role="status" aria-label="Memuat alat" />;
const TOOLS = [
  { id: "typography", label: "Tipografi", desc: "Cari titik saat judul dan isi jelas bedanya.", C: dynamic(() => import("@/components/playground/TypographyPlayground"), { loading, ssr: false }) },
  { id: "spacing", label: "Jarak", desc: "Cari jarak yang pas, lalu cek apakah masuk kelipatan 8.", C: dynamic(() => import("@/components/playground/SpacingPlayground"), { loading, ssr: false }) },
  { id: "contrast", label: "Kontras", desc: "Uji pasangan warna dengan patokan WCAG.", C: dynamic(() => import("@/components/playground/ContrastChecker"), { loading, ssr: false }) },
  { id: "palette", label: "Palet", desc: "Satu warna dasar jadi sepuluh tingkat, siap dipakai.", C: dynamic(() => import("@/components/playground/PaletteGenerator"), { loading, ssr: false }) },
  { id: "components", label: "Keadaan komponen", desc: "Lihat semua keadaan tombol dan kolom isian.", C: dynamic(() => import("@/components/playground/ComponentSimulator"), { loading, ssr: false }) },
  { id: "wireframe", label: "Wireframe", desc: "Susun rangka halaman dan ubah urutannya.", C: dynamic(() => import("@/components/playground/WireframeBuilder"), { loading, ssr: false }) },
  { id: "userflow", label: "Alur", desc: "Rangkai langkah, lalu cek apakah ada jalan buntu.", C: dynamic(() => import("@/components/playground/UserFlowBuilder"), { loading, ssr: false }) },
  { id: "shadow", label: "Bayangan", desc: "Racik bayangan yang halus, lalu salin.", C: dynamic(() => import("@/components/playground/ShadowPlayground"), { loading, ssr: false }) },
  { id: "gradient", label: "Gradasi", desc: "Padukan dua warna dengan tenang.", C: dynamic(() => import("@/components/playground/GradientBuilder"), { loading, ssr: false }) },
];

export function Playground() {
  const [active, setActive] = useState<string | null>(null);
  const tabs = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const read = () => {
      const h = location.hash.slice(1);
      setActive(TOOLS.some((t) => t.id === h) ? h : "typography");
    };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, []);

  // Tab aktif digeser ke dalam pandangan tanpa menggulir halaman.
  useEffect(() => {
    const row = tabs.current;
    const el = row?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (row && el) row.scrollTo({ left: el.offsetLeft - row.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  const go = (id: string) => {
    setActive(id);
    history.replaceState(history.state, "", `#${id}`);
  };
  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const i = (TOOLS.findIndex((t) => t.id === active) + d + TOOLS.length) % TOOLS.length;
    go(TOOLS[i].id);
    tabs.current?.querySelectorAll<HTMLElement>('[role="tab"]')[i].focus();
  };

  const tool = TOOLS.find((t) => t.id === active);
  return (
    <>
      <div ref={tabs} role="tablist" aria-label="Alat" onKeyDown={onKey} className="hide-scrollbar relative -mx-5 flex gap-2 overflow-x-auto px-5 py-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {TOOLS.map((t) => (
          <button key={t.id} role="tab" id={`tab-${t.id}`} aria-selected={active === t.id} aria-controls="alat" tabIndex={active === t.id ? 0 : -1} onClick={() => go(t.id)} className="chip !min-h-[46px] shrink-0 !px-4 !text-[15px]">
            {t.label}
          </button>
        ))}
      </div>
      <section id="alat" role="tabpanel" aria-labelledby={tool ? `tab-${tool.id}` : undefined} className="mt-8 min-h-[520px]">
        {tool ? (
          <div key={tool.id} className="expand">
            <h2 className="mb-7 max-w-[34ch] text-2xl font-bold sm:text-3xl">{tool.desc}</h2>
            <tool.C />
          </div>
        ) : loading()}
      </section>
    </>
  );
}
