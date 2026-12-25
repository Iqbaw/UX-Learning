import type { SkillKey } from "@/lib/types";
import { SKILL_LABELS, SKILL_ORDER } from "@/lib/skills";

export function SkillBars({ scores }: { scores: Record<SkillKey, number> }) {
  return (
    <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
      {SKILL_ORDER.map((k) => (
        <li key={k} className="text-[15px]">
          <span className="mb-1.5 flex justify-between">
            <span>{SKILL_LABELS[k]}</span>
            <span className="text-muted">{scores[k]}%</span>
          </span>
          <span className="bar"><span style={{ transform: `scaleX(${scores[k] / 100})` }} /></span>
        </li>
      ))}
    </ul>
  );
}
