"use client";

import { useState } from "react";
import type { CaseStudy } from "@/data/portfolio";

export function CaseTabs({ studies }: { studies: CaseStudy[] }) {
  const [active, setActive] = useState(studies[0].id);
  const study = studies.find((c) => c.id === active)!;
  return (
    <div className="min-w-0">
      <div role="group" aria-label="Pilih kerangka" className="flex flex-wrap gap-2">
        {studies.map((c) => (
          <button key={c.id} onClick={() => setActive(c.id)} aria-pressed={active === c.id} className="chip !min-h-[46px] !px-4 !text-[15px]">{c.label}</button>
        ))}
      </div>
      <div key={study.id} className="expand mt-9">
        <h2 className="text-3xl font-bold leading-tight sm:text-4xl">{study.title}</h2>
        <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-muted">{study.summary}</p>
        <ol className="mt-10">
          {study.steps.map((s) => (
            <li key={s.key} className="grid gap-x-8 gap-y-3 border-t py-7 sm:grid-cols-[170px_1fr]">
              <h3 className="text-lg font-bold">{s.title}</h3>
              <div>
                <p className="text-[16px] leading-relaxed">{s.guide}</p>
                <p className="mt-4 rounded-xl bg-surface p-4 text-[15.5px] leading-relaxed"><span className="text-muted">Contoh kalimat: </span>“{s.example}”</p>
              </div>
            </li>
          ))}
        </ol>
        <section className="border-t pt-8">
          <h3 className="text-xl font-bold">Yang sering keliru</h3>
          <ul className="mt-4 grid gap-3">
            {study.mistakes.map((m) => <li key={m} className="flex gap-3.5 leading-relaxed"><span className="mt-[.6em] h-2 w-2 shrink-0 rotate-45 bg-bad" aria-hidden="true" />{m}</li>)}
          </ul>
        </section>
      </div>
    </div>
  );
}
