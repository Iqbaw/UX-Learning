"use client";

import Link from "next/link";
import { useApp } from "@/context/AppProvider";
import { IconArrowRight } from "@/components/icons";

/** Pengunjung baru mulai dari modul 1, yang kembali langsung melanjutkan. */
export function StartButton({ className = "btn-primary" }: { className?: string }) {
  const { modules, lastOpenedModule, hydrated } = useApp();
  const last = hydrated ? modules.find((m) => m.slug === lastOpenedModule) : undefined;
  return (
    <Link href={`/lesson/${(last ?? modules[0]).slug}`} className={`btn !min-h-[56px] !px-7 !text-base ${className}`}>
      {last ? `Lanjutkan ${last.title}` : "Mulai lesson pertama"}
      <IconArrowRight width={20} height={20} />
    </Link>
  );
}
