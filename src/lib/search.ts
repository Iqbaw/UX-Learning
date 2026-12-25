export interface SearchItem {
  title: string;
  subtitle: string;
  href: string;
  kind: "Modul" | "Lesson" | "Glosarium" | "Halaman";
  keywords: string;
}

export function searchItems(query: string, index: SearchItem[]): SearchItem[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];
  return index
    .map((item) => {
      const title = item.title.toLowerCase();
      const hay = `${title} ${item.subtitle} ${item.keywords}`.toLowerCase();
      let score = 0;
      for (const t of terms) {
        if (title.startsWith(t)) score += 5;
        else if (title.includes(t)) score += 3;
        else if (hay.includes(t)) score += 1;
      }
      return { item, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map((r) => r.item);
}
