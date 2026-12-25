import { curriculum } from "@/data/curriculum";
import { glossary } from "@/data/glossary";

import type { SearchItem } from "@/lib/search";

const pages: SearchItem[] = [
  {
    title: "Belajar",
    subtitle: "Lanjutkan lesson, lihat progres dan tugas hari ini",
    href: "/dashboard",
    kind: "Halaman",
    keywords: "dashboard progress progres skill radar beranda",
  },
  {
    title: "Kurikulum 12 bulan",
    subtitle: "Dua belas modul, dikerjakan berurutan",
    href: "/curriculum",
    kind: "Halaman",
    keywords: "kurikulum roadmap timeline 12 bulan modul",
  },
  {
    title: "Playground",
    subtitle: "Sembilan alat: tipografi, jarak, kontras, palet, wireframe, dan lainnya",
    href: "/playground",
    kind: "Halaman",
    keywords:
      "playground latihan tipografi jarak palet warna gradasi bayangan alur typography spacing kontras contrast user flow wireframe button state komponen",
  },
  {
    title: "Panduan portfolio",
    subtitle: "Tiga kerangka studi kasus dengan contoh kalimat",
    href: "/portfolio",
    kind: "Halaman",
    keywords: "portfolio case study saas mobile landing conversion",
  },
  {
    title: "Rencana harian",
    subtitle: "Empat kegiatan sehari dan kalender belajarmu",
    href: "/daily-plan",
    kind: "Halaman",
    keywords: "daily plan harian checklist streak rutin",
  },
  {
    title: "Glosarium",
    subtitle: "Istilah UI/UX dalam bahasa sehari-hari",
    href: "/glossary",
    kind: "Halaman",
    keywords: "glosarium kamus istilah definisi",
  },
];

export function buildSearchIndex(): SearchItem[] {
  const moduleItems: SearchItem[] = curriculum.map((m) => ({
    title: m.title,
    subtitle: `Bulan ${m.month} • ${m.level} • ${m.tagline}`,
    href: `/lesson/${m.slug}`,
    kind: "Modul",
    keywords: `${m.title} ${m.tagline} ${m.description} ${m.skills.join(" ")}`,
  }));

  const lessonItems: SearchItem[] = curriculum.flatMap((m) =>
    m.lessons.map((l) => ({
      title: l.title,
      subtitle: `${m.title} • ${l.estimatedMinutes} menit`,
      href: `/lesson/${m.slug}#${l.id}`,
      kind: "Lesson" as const,
      keywords: `${l.title} ${l.objective} ${m.title}`,
    })),
  );

  const glossaryItems: SearchItem[] = glossary.map((g) => ({
    title: g.term,
    subtitle: g.short,
    href: `/glossary#${encodeURIComponent(g.term)}`,
    kind: "Glosarium",
    keywords: `${g.term} ${g.short} ${g.full}`,
  }));

  return [...pages, ...moduleItems, ...lessonItems, ...glossaryItems];
}
