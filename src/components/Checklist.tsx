"use client";

import { useEffect, useState } from "react";
import { loadJSON, saveJSON } from "@/lib/storage";

export function TickBox({ on, className = "" }: { on: boolean; className?: string }) {
  return (
    <span
      className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border-[1.5px] transition-colors duration-200 ${
        on ? "border-ok bg-ok" : "border-muted"
      } ${className}`}
    >
      <svg viewBox="0 0 24 24" className={`tick h-4 w-4 ${on ? "tick-on" : ""}`} aria-hidden="true">
        <path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="rgb(var(--surface))" strokeWidth="3.4" />
      </svg>
    </span>
  );
}

export function Checklist({ storageKey, items }: { storageKey: string; items: string[] }) {
  const [checked, setChecked] = useState<boolean[]>(() => items.map(() => false));

  useEffect(() => {
    const saved = loadJSON<boolean[]>(`checklist:${storageKey}`, []);
    setChecked(items.map((_, i) => saved[i] ?? false));
  }, [storageKey, items]);

  const toggle = (i: number) =>
    setChecked((prev) => {
      const next = prev.map((v, k) => (k === i ? !v : v));
      saveJSON(`checklist:${storageKey}`, next);
      return next;
    });

  const count = checked.filter(Boolean).length;
  return (
    <div>
      <div className="mb-2 flex items-center gap-3 text-sm text-muted">
        <span className="bar flex-1">
          <span style={{ transform: `scaleX(${items.length ? count / items.length : 0})` }} />
        </span>
        {count}/{items.length}
      </div>
      <ul>
        {items.map((item, i) => (
          <li key={i}>
            <button
              onClick={() => toggle(i)}
              aria-pressed={checked[i]}
              className="flex min-h-[44px] w-full items-start gap-3 py-2.5 text-left text-[15px] leading-snug"
            >
              <TickBox on={checked[i]} />
              <span className={checked[i] ? "text-muted" : ""}>{item}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
