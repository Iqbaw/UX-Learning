"use client";

import Link from "next/link";
import { useApp } from "@/context/AppProvider";
import { IconCheck, IconLock } from "@/components/icons";

/** Bungkus kartu modul: tautan kalau terbuka, kartu diam kalau masih terkunci. */
export function ModuleLink({
  moduleId,
  className = "",
  children,
}: {
  moduleId: string;
  className?: string;
  children: React.ReactNode;
}) {
  const { modules, hydrated, isModuleUnlocked, moduleProgressPct } = useApp();
  const i = modules.findIndex((m) => m.id === moduleId);
  const mod = modules[i];
  const locked = hydrated && !isModuleUnlocked(moduleId);
  const pct = hydrated ? moduleProgressPct(moduleId) : 0;

  const status = (
    <p className="flex min-h-[24px] items-center gap-2.5 text-[15px] md:col-start-2">
      {locked ? (
        <span className="flex items-center gap-2 text-muted">
          <IconLock width={16} height={16} /> Terbuka setelah {modules[i - 1].title}
        </span>
      ) : pct === 100 ? (
        <span className="flex items-center gap-2 font-semibold text-ok">
          <IconCheck width={17} height={17} /> Selesai
        </span>
      ) : pct > 0 ? (
        <>
          <span className="bar w-32"><span style={{ transform: `scaleX(${pct / 100})` }} /></span> {pct}%
        </>
      ) : (
        <span className="link">Buka modul</span>
      )}
    </p>
  );

  return locked ? (
    <div className={className} aria-disabled="true">
      {children}
      {status}
    </div>
  ) : (
    <Link href={`/lesson/${mod.slug}`} className={`group ${className}`}>
      {children}
      {status}
    </Link>
  );
}

export function TotalProgress() {
  const { hydrated, totalProgressPct, completedLessons, totalLessons, modules } = useApp();
  const ids = new Set(modules.flatMap((m) => m.lessons.map((l) => l.id)));
  const n = completedLessons.filter((id) => ids.has(id)).length;
  return (
    <div className="flex max-w-xl items-center gap-4 text-[15px]">
      <span className="bar flex-1"><span style={{ transform: `scaleX(${hydrated ? totalProgressPct / 100 : 0})` }} /></span>
      <span>{hydrated ? n : 0} dari {totalLessons} lesson selesai</span>
    </div>
  );
}
