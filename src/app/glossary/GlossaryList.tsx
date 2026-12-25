"use client";

import { useState } from "react";
import type { GlossaryTerm } from "@/lib/types";
import { IconSearch } from "@/components/icons";

export function GlossaryList({ terms }: { terms: GlossaryTerm[] }) {
  const [q, setQ] = useState("");
  const t = q.trim().toLowerCase();
  const shown = terms.filter((g) => !t || `${g.term} ${g.short} ${g.full}`.toLowerCase().includes(t));
  return (
    <>
      <label className="card flex max-w-md items-center gap-3 px-4">
        <IconSearch className="text-muted" />
        <span className="sr-only">Cari istilah</span>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari, misalnya funnel" className="h-14 min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted" />
      </label>
      <p className="sr-only" role="status">{shown.length} istilah</p>
      {shown.length === 0 && <p className="mt-10 text-lg">Belum ada istilah “{q}”. Coba kata yang lebih umum.</p>}
      <dl className="mt-10 border-t">
        {shown.map((g) => (
          <div key={g.term} id={encodeURIComponent(g.term)} className="grid gap-x-10 gap-y-2 border-b py-8 target:bg-surface md:grid-cols-[260px_1fr_1fr]">
            <dt className="text-2xl font-bold leading-tight">{g.term}</dt>
            <dd className="text-[16px] leading-relaxed"><b className="font-semibold">{g.short}</b> {g.full}</dd>
            <dd className="text-[15px] leading-relaxed text-muted">Contoh: {g.example}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
