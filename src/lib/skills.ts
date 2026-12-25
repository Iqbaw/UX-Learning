import type { ModuleMeta, SkillKey } from "@/lib/types";

export const SKILL_LABELS: Record<SkillKey, string> = {
  visualUI: "Visual UI",
  uxThinking: "UX Thinking",
  research: "Research",
  figma: "Figma",
  designSystem: "Design System",
  accessibility: "Accessibility",
  productThinking: "Product Thinking",
  handoff: "Handoff",
  portfolio: "Portfolio",
};

const SKILL_ORDER: SkillKey[] = [
  "visualUI",
  "uxThinking",
  "research",
  "figma",
  "designSystem",
  "accessibility",
  "productThinking",
  "handoff",
  "portfolio",
];

export function computeSkillScores(
  modules: ModuleMeta[],
  completedLessons: string[],
): Record<SkillKey, number> {
  // For each skill, gather lessons from modules tagged with that skill,
  // score = completed / total within those modules.
  const totals: Record<string, number> = {};
  const done: Record<string, number> = {};
  for (const key of SKILL_ORDER) {
    totals[key] = 0;
    done[key] = 0;
  }

  for (const mod of modules) {
    for (const skill of mod.skills) {
      totals[skill] += mod.lessons.length;
      done[skill] += mod.lessons.filter((l) =>
        completedLessons.includes(l.id),
      ).length;
    }
  }

  const out = {} as Record<SkillKey, number>;
  for (const key of SKILL_ORDER) {
    out[key] = totals[key] === 0 ? 0 : Math.round((done[key] / totals[key]) * 100);
  }
  return out;
}

export { SKILL_ORDER };
