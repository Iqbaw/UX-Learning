import type { Module, ModuleMeta } from "@/lib/types";
import { m1 } from "./modules/m1";
import { m2 } from "./modules/m2";
import { m3 } from "./modules/m3";
import { m4 } from "./modules/m4";
import { m5 } from "./modules/m5";
import { m6 } from "./modules/m6";
import { m7 } from "./modules/m7";
import { m8 } from "./modules/m8";
import { m9 } from "./modules/m9";
import { m10 } from "./modules/m10";
import { m11 } from "./modules/m11";
import { m12 } from "./modules/m12";

/**
 * Isi lengkap kurikulum. Hanya untuk komponen server: jangan diimpor dari
 * file "use client", supaya materi tidak ikut terkirim sebagai JavaScript.
 */
export const curriculum: Module[] = [m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12];

export function getModuleMeta(): ModuleMeta[] {
  return curriculum.map((m) => ({
    id: m.id,
    slug: m.slug,
    title: m.title,
    month: m.month,
    level: m.level,
    tagline: m.tagline,
    hours: m.estimatedHours,
    skills: m.skills,
    lessons: m.lessons.map((l) => ({ id: l.id, title: l.title, minutes: l.estimatedMinutes })),
  }));
}
